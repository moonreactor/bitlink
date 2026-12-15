import re
from uuid import UUID

from fastapi import APIRouter, Depends, Header, HTTPException, Query, Request, status
from sqlalchemy.orm import Session, joinedload, selectinload

from app.core.security import verify_password
from app.db.session import get_db
from app.models.analytics import LinkClick, PageView
from app.models.growth import GrowthCtaClick
from app.models.link import Link
from app.models.profile import Profile
from app.models.subscriber import Subscriber
from app.schemas.analytics import ClickRequest, ClickResponse, ReleasePreviewOut, SubscribeRequest, TrackMeta, UnlockProfileRequest
from app.schemas.link import PublicLinkOut
from app.schemas.product import PublicProductOut
from app.schemas.public import PublicDirectoryItem, PublicDomainResolveOut, PublicProfileOut
from app.schemas.section import PublicSectionOut
from app.schemas.social import SocialLinkOut
from app.services.link_layout import public_blocks
from app.services.analytics import detect_device, hash_visitor, normalize_referrer
from app.services.domain import normalize_domain
from app.services.embeds import public_embed_payload
from app.services.geo import client_ip, visitor_country
from app.services.releases import deezer_preview, platform_url, public_release
from app.services.scheduling import is_link_visible
from app.services.verification import verification_fields
from app.services.youtube import extract_youtube_video_id

router = APIRouter(prefix="/public", tags=["public"])


def _profile_query(db: Session):
    return db.query(Profile).options(
        joinedload(Profile.links),
        selectinload(Profile.sections),
        joinedload(Profile.products),
    )


def load_profile_for_user(db: Session, user_id) -> Profile:
    profile = _profile_query(db).filter(Profile.user_id == user_id).first()
    if profile is None:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile


def _verified_domain(profile: Profile) -> str | None:
    return profile.custom_domain if profile.custom_domain and profile.custom_domain_verified else None


def _suspicious_fields(profile: Profile) -> dict:
    """The private note to the owner (`suspicious_note`) is deliberately left out."""
    flagged = bool(profile.is_suspicious)
    return {
        "is_suspicious": flagged,
        "suspicious_reason": profile.suspicious_reason if flagged else None,
        "suspicious_reason_text": profile.suspicious_reason_text if flagged else None,
    }


def _get_profile(db: Session, username: str) -> Profile:
    profile = (
        _profile_query(db)
        .filter(Profile.username == username.lower())
        .first()
    )
    if profile is None:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile


def _public_products(profile: Profile) -> list[PublicProductOut]:
    items = [
        p
        for p in (profile.products or [])
        if p.is_active
    ]
    items.sort(key=lambda p: (p.position, p.created_at))
    return [
        PublicProductOut(
            id=p.id,
            title=p.title,
            description=p.description,
            price_label=p.price_label,
            checkout_url=p.checkout_url,
            thumbnail_url=p.thumbnail_url,
        )
        for p in items
    ]


def _client_meta(request: Request, referrer: str | None, visitor_id: str | None, source: str | None = None) -> dict:
    ua = request.headers.get("user-agent")
    ip = client_ip(request)
    return {
        "visitor_hash": hash_visitor(visitor_id, ua, ip),
        "referrer": normalize_referrer(referrer or request.headers.get("referer"), source),
        "user_agent": ua,
        "country": visitor_country(request),
        "device": detect_device(ua),
    }


def _public_link(link: Link) -> PublicLinkOut:
    link_type = link.link_type or "url"
    hide_url = bool(link.lock_code_hash) or link_type == "header"
    return PublicLinkOut(
        id=link.id,
        title=link.title,
        url=None if hide_url else link.url,
        link_type=link_type,
        display=link.display or "button",
        section_id=link.section_id,
        thumbnail_url=link.thumbnail_url,
        icon=link.icon,
        animation=link.animation or "none",
        is_featured=link.is_featured,
        has_lock=bool(link.lock_code_hash),
        embed=None if link.lock_code_hash else public_embed_payload(link_type, link.url),
        release=(
            public_release(link.release_data)
            if link_type == "release" and not link.lock_code_hash
            else None
        ),
    )


@router.get("/by-domain/{host}", response_model=PublicDomainResolveOut)
def resolve_by_domain(host: str, db: Session = Depends(get_db)) -> PublicDomainResolveOut:
    try:
        domain = normalize_domain(host)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail="Domain not found") from exc

    profile = (
        db.query(Profile)
        .filter(
            Profile.custom_domain == domain,
            Profile.custom_domain_verified.is_(True),
        )
        .first()
    )
    if profile is None:
        # Also try with www stripped already handled; accept exact stored host
        profile = (
            db.query(Profile)
            .filter(
                Profile.custom_domain == host.strip().lower().split(":")[0],
                Profile.custom_domain_verified.is_(True),
            )
            .first()
        )
    if profile is None or not profile.custom_domain:
        raise HTTPException(status_code=404, detail="Domain not found")
    return PublicDomainResolveOut(username=profile.username, custom_domain=profile.custom_domain)


def _directory_items(rows: list[Profile]) -> list[PublicDirectoryItem]:
    return [
        PublicDirectoryItem(
            username=p.username,
            display_name=p.display_name,
            bio=p.bio,
            avatar_url=p.avatar_url,
            language=p.language,
            is_verified=bool(p.is_verified),
            verification_type=verification_fields(p)["verification_type"],
            updated_at=p.updated_at,
        )
        for p in rows
    ]


@router.get("/directory", response_model=list[PublicDirectoryItem])
def public_directory(
    limit: int = Query(default=12, ge=1, le=5000),
    lang: str | None = Query(default=None, pattern="^(en|es|pt)$"),
    db: Session = Depends(get_db),
) -> list[PublicDirectoryItem]:
    """Opt-in directory: only unlocked profiles that chose to be discoverable."""
    q = db.query(Profile).filter(
        Profile.discoverable.is_(True),
        Profile.profile_password_hash.is_(None),
    )
    if lang:
        q = q.filter(Profile.language == lang)
    # Verified profiles first (a perk of the badge), then the most recently updated.
    rows = q.order_by(Profile.is_verified.desc(), Profile.updated_at.desc()).limit(limit).all()
    return _directory_items(rows)


@router.get("/showcase", response_model=list[PublicDirectoryItem])
def public_showcase(
    limit: int = Query(default=24, ge=1, le=100),
    lang: str | None = Query(default=None, pattern="^(en|es|pt)$"),
    db: Session = Depends(get_db),
) -> list[PublicDirectoryItem]:
    """Marketing gallery: only unlocked profiles that accepted showcase consent."""
    q = db.query(Profile).filter(
        Profile.showcase_consent == "accepted",
        Profile.profile_password_hash.is_(None),
    )
    if lang:
        q = q.filter(Profile.language == lang)
    rows = q.order_by(Profile.showcase_consent_at.desc().nulls_last(), Profile.updated_at.desc()).limit(limit).all()
    return _directory_items(rows)


@router.get("/{username}", response_model=PublicProfileOut)
def get_public_profile(
    username: str,
    unlock_token: str | None = Header(default=None, alias="X-Profile-Unlock"),
    db: Session = Depends(get_db),
) -> PublicProfileOut:
    profile = _get_profile(db, username)
    unlocked = False
    if profile.profile_password_hash and unlock_token:
        unlocked = verify_password(unlock_token, profile.profile_password_hash)
    return build_public_profile(profile, unlocked=unlocked)


def build_public_profile(profile: Profile, *, unlocked: bool = False) -> PublicProfileOut:
    """What visitors see; `unlocked=True` skips the password gate (owner preview)."""
    is_locked = bool(profile.profile_password_hash)
    if is_locked and not unlocked:
        return PublicProfileOut(
            username=profile.username,
            display_name=profile.display_name,
            bio=None,
            avatar_url=profile.avatar_url,
            theme_json=profile.theme_json or {},
            seo_title=profile.seo_title,
            seo_description=profile.seo_description,
            remove_branding=profile.remove_branding,
            **verification_fields(profile),
            verified_domain=_verified_domain(profile),
            **_suspicious_fields(profile),
            show_email_capture=False,
            show_phone_capture=False,
            tip_jar_enabled=False,
            tip_jar_url=None,
            tip_jar_label="Tip me",
            google_analytics_id=None,
            meta_pixel_id=None,
            is_locked=True,
            redirect_url=None,
            background_music_enabled=False,
            background_music_video_id=None,
            links=[],
            social_links=[],
            products=[],
            language=profile.language,
            created_at=profile.created_at,
            updated_at=profile.updated_at,
        )

    visible_links = [l for l in profile.links if is_link_visible(l)]
    redirect_url = None
    # A flagged page never auto-redirects: visitors must get to see the warning.
    if profile.redirect_link_id and not profile.is_suspicious:
        for link in visible_links:
            if (
                link.id == profile.redirect_link_id
                and not link.lock_code_hash
                and (link.link_type or "url") == "url"
            ):
                redirect_url = link.url
                break

    icon_links = sorted(
        (l for l in visible_links if l.display == "icon" and not l.lock_code_hash),
        key=lambda l: (l.position, l.created_at),
    )
    visible_links = [l for l in visible_links if l.display != "icon"]
    blocks = public_blocks(visible_links, profile.sections)
    public_links = [_public_link(l) for _, items in blocks for l in items]
    public_sections = [
        PublicSectionOut(id=sec.id, title=sec.title, layout=sec.layout)
        for sec, _ in blocks
        if sec is not None
    ]

    return PublicProfileOut(
        username=profile.username,
        display_name=profile.display_name,
        bio=profile.bio,
        avatar_url=profile.avatar_url,
        theme_json=profile.theme_json or {},
        seo_title=profile.seo_title,
        seo_description=profile.seo_description,
        remove_branding=profile.remove_branding,
        **verification_fields(profile),
        verified_domain=_verified_domain(profile),
        **_suspicious_fields(profile),
        show_email_capture=profile.show_email_capture,
        show_phone_capture=bool(getattr(profile, "show_phone_capture", False)),
        tip_jar_enabled=bool(
            getattr(profile, "tip_jar_enabled", False) and getattr(profile, "tip_jar_url", None)
        ),
        tip_jar_url=getattr(profile, "tip_jar_url", None),
        tip_jar_label=getattr(profile, "tip_jar_label", None) or "Tip me",
        google_analytics_id=getattr(profile, "google_analytics_id", None),
        meta_pixel_id=getattr(profile, "meta_pixel_id", None),
        is_locked=False,
        redirect_url=redirect_url,
        background_music_enabled=bool(
            profile.background_music_enabled and profile.background_music_url
        ),
        background_music_video_id=(
            extract_youtube_video_id(profile.background_music_url)
            if profile.background_music_enabled
            else None
        ),
        links=public_links,
        sections=public_sections,
        social_links=[
            SocialLinkOut(id=l.id, platform=l.title, url=l.url, position=i)
            for i, l in enumerate(icon_links)
        ],
        products=_public_products(profile),
        language=profile.language,
        discoverable=bool(profile.discoverable),
        created_at=profile.created_at,
        updated_at=profile.updated_at,
    )


@router.post("/{username}/unlock")
def unlock_profile(
    username: str,
    payload: UnlockProfileRequest,
    db: Session = Depends(get_db),
) -> dict:
    profile = _get_profile(db, username)
    if not profile.profile_password_hash:
        return {"unlocked": True}
    if not verify_password(payload.password, profile.profile_password_hash):
        raise HTTPException(status_code=401, detail="Invalid password")
    return {"unlocked": True, "unlock_token": payload.password}


@router.post("/{username}/view", status_code=status.HTTP_204_NO_CONTENT)
def track_view(
    username: str,
    request: Request,
    payload: TrackMeta | None = None,
    db: Session = Depends(get_db),
) -> None:
    profile = _get_profile(db, username)
    if profile.profile_password_hash:
        return
    meta = _client_meta(
        request,
        payload.referrer if payload else None,
        payload.visitor_id if payload else None,
        payload.source if payload else None,
    )
    db.add(PageView(profile_id=profile.id, **meta))
    db.commit()


@router.post("/{username}/cta-click", status_code=status.HTTP_204_NO_CONTENT)
def track_create_cta_click(
    username: str,
    request: Request,
    payload: TrackMeta | None = None,
    db: Session = Depends(get_db),
) -> None:
    """Record a click on the public “Create your Bitlink” CTA for growth attribution."""
    profile = (
        db.query(Profile)
        .filter(Profile.username == username.lower())
        .first()
    )
    meta = _client_meta(
        request,
        payload.referrer if payload else None,
        payload.visitor_id if payload else None,
        payload.source if payload else None,
    )
    ua = meta.get("user_agent")
    referrer = meta.get("referrer")
    db.add(
        GrowthCtaClick(
            source_username=(profile.username if profile else username.lower())[:30],
            source_profile_id=profile.id if profile else None,
            visitor_hash=meta["visitor_hash"],
            referrer=(referrer[:500] if referrer else None),
            user_agent=(ua[:500] if ua else None),
            country=meta["country"],
            device=meta["device"],
        )
    )
    db.commit()


@router.post("/{username}/links/{link_id}/click", response_model=ClickResponse)
def track_click(
    username: str,
    link_id: UUID,
    request: Request,
    payload: ClickRequest,
    db: Session = Depends(get_db),
) -> ClickResponse:
    profile = _get_profile(db, username)
    link = db.query(Link).filter(Link.id == link_id, Link.profile_id == profile.id).first()
    if link is None or not is_link_visible(link):
        raise HTTPException(status_code=404, detail="Link not found")

    if (link.link_type or "url") == "header":
        raise HTTPException(status_code=400, detail="Headers are not clickable")

    if link.lock_code_hash:
        if not payload.unlock_code or not verify_password(payload.unlock_code, link.lock_code_hash):
            raise HTTPException(status_code=401, detail="Invalid unlock code")

    target = link.url
    platform = None
    if (link.link_type or "url") == "release" and payload.platform:
        found = platform_url(link.release_data, payload.platform)
        if found:
            target, platform = found, payload.platform

    meta = _client_meta(request, payload.referrer, payload.visitor_id, payload.source)
    db.add(LinkClick(link_id=link.id, profile_id=profile.id, platform=platform, **meta))
    db.commit()
    return ClickResponse(url=target, unlocked=True)


@router.get("/{username}/links/{link_id}/preview", response_model=ReleasePreviewOut)
def release_preview(username: str, link_id: UUID, db: Session = Depends(get_db)) -> ReleasePreviewOut:
    """30-second audio preview of a release link (Deezer URLs expire, so they are fetched here)."""
    profile = _get_profile(db, username)
    link = db.query(Link).filter(Link.id == link_id, Link.profile_id == profile.id).first()
    if (
        link is None
        or not link.is_active
        or link.lock_code_hash
        or (link.link_type or "url") != "release"
        or not is_link_visible(link)
    ):
        raise HTTPException(status_code=404, detail="Preview not found")
    data = link.release_data or {}
    url = data.get("preview_url") or (deezer_preview(data["deezer_id"]) if data.get("deezer_id") else None)
    if not url:
        raise HTTPException(status_code=404, detail="Preview not found")
    return ReleasePreviewOut(url=url)


@router.post("/{username}/subscribe", status_code=status.HTTP_201_CREATED)
def subscribe(
    username: str,
    payload: SubscribeRequest,
    db: Session = Depends(get_db),
) -> dict:
    profile = _get_profile(db, username)
    email = payload.email.lower().strip() if payload.email else None
    phone_raw = (payload.phone or "").strip() or None
    phone = re.sub(r"[^\d+]", "", phone_raw) if phone_raw else None

    if not email and not phone:
        raise HTTPException(status_code=400, detail="Email or phone is required.")

    if email and not profile.show_email_capture:
        raise HTTPException(status_code=400, detail="Email capture disabled")
    if phone and not getattr(profile, "show_phone_capture", False):
        raise HTTPException(status_code=400, detail="Phone capture disabled")
    if not profile.show_email_capture and not getattr(profile, "show_phone_capture", False):
        raise HTTPException(status_code=400, detail="Lead capture disabled")

    if email:
        existing = (
            db.query(Subscriber)
            .filter(Subscriber.profile_id == profile.id, Subscriber.email == email)
            .first()
        )
        if existing:
            if phone and not existing.phone:
                existing.phone = phone
                db.commit()
            return {"ok": True, "already_subscribed": True}

    if phone:
        existing_phone = (
            db.query(Subscriber)
            .filter(Subscriber.profile_id == profile.id, Subscriber.phone == phone)
            .first()
        )
        if existing_phone:
            if email and not existing_phone.email:
                existing_phone.email = email
                db.commit()
            return {"ok": True, "already_subscribed": True}

    db.add(
        Subscriber(
            profile_id=profile.id,
            email=email if profile.show_email_capture else None,
            phone=phone if getattr(profile, "show_phone_capture", False) else None,
        )
    )
    db.commit()
    return {"ok": True, "already_subscribed": False}
