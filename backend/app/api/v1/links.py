from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.api.v1.profile import get_user_profile
from app.core.deps import get_current_user
from app.core.security import hash_password
from app.db.session import get_db
from app.models.link import Link
from app.models.link_section import LinkSection
from app.models.user import User
from app.schemas.link import LinkCreate, LinkOut, LinkReorderRequest, LinkUpdate, ReleaseLookupOut
from app.services.embeds import prepare_link_url
from app.services.link_layout import next_section_link_position, next_top_position
from app.services.link_meta import fetch_link_meta
from app.services.releases import fallback_release, public_release, resolve_release

router = APIRouter(prefix="/me/links", tags=["links"])


class LinkMetaOut(BaseModel):
    url: str
    title: str
    favicon_url: str | None = None
    domain: str | None = None


def _owned_section(db: Session, profile_id, section_id) -> LinkSection:
    section = (
        db.query(LinkSection)
        .filter(LinkSection.id == section_id, LinkSection.profile_id == profile_id)
        .first()
    )
    if section is None:
        raise HTTPException(status_code=404, detail="Section not found")
    return section


def _end_position(db: Session, profile_id, section_id, display: str = "button") -> int:
    """Next position at the end of a section, or at the end of the page when `section_id` is None.

    Icon links have their own order (the icon row), separate from the page layout.
    """
    links = db.query(Link).filter(Link.profile_id == profile_id).all()
    if display == "icon":
        positions = [l.position for l in links if l.display == "icon"]
        return (max(positions) + 1) if positions else 0
    links = [l for l in links if l.display != "icon"]
    if section_id is not None:
        return next_section_link_position(links, section_id)
    sections = db.query(LinkSection).filter(LinkSection.profile_id == profile_id).all()
    return next_top_position(links, sections)


def _link_out(link: Link) -> LinkOut:
    return LinkOut(
        id=link.id,
        title=link.title,
        url=link.url,
        link_type=link.link_type or "url",
        display=link.display or "button",
        section_id=link.section_id,
        thumbnail_url=link.thumbnail_url,
        icon=link.icon,
        animation=link.animation or "none",
        is_active=link.is_active,
        is_featured=link.is_featured,
        position=link.position,
        visible_from=link.visible_from,
        visible_until=link.visible_until,
        has_lock=bool(link.lock_code_hash),
        release=public_release(link.release_data) if link.link_type == "release" else None,
        created_at=link.created_at,
        updated_at=link.updated_at,
    )


@router.get("/meta", response_model=LinkMetaOut)
def preview_link_meta(
    url: str = Query(..., min_length=3, max_length=2048),
    current_user: User = Depends(get_current_user),
) -> LinkMetaOut:
    _ = current_user
    try:
        meta = fetch_link_meta(url)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
    return LinkMetaOut(**meta)


def _refresh_release(link: Link) -> None:
    """Look the release up again; keep the old data if the lookup fails this time."""
    if link.link_type != "release":
        link.release_data = None
        return
    found = resolve_release(link.url)
    if found:
        link.release_data = found
    elif not link.release_data or link.release_data.get("source_url") != link.url:
        link.release_data = fallback_release(link.url)
    if link.release_data is not None:
        link.release_data = {**link.release_data, "source_url": link.url}


@router.get("/release-lookup", response_model=ReleaseLookupOut)
def release_lookup(
    url: str = Query(..., min_length=3, max_length=2000),
    current_user: User = Depends(get_current_user),
) -> ReleaseLookupOut:
    """Editor preview: what the release card will show for a pasted music link."""
    _ = current_user
    try:
        normalized = prepare_link_url("release", url, "")
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
    found = resolve_release(normalized)
    return ReleaseLookupOut(url=normalized, found=bool(found), release=public_release(found))


@router.get("", response_model=list[LinkOut])
def list_links(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[LinkOut]:
    profile = get_user_profile(db, current_user)
    links = (
        db.query(Link)
        .filter(Link.profile_id == profile.id)
        .order_by(Link.position.asc(), Link.created_at.asc())
        .all()
    )
    return [_link_out(l) for l in links]


@router.post("", response_model=LinkOut, status_code=status.HTTP_201_CREATED)
def create_link(
    payload: LinkCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> LinkOut:
    profile = get_user_profile(db, current_user)
    if payload.section_id is not None:
        _owned_section(db, profile.id, payload.section_id)
    position = _end_position(db, profile.id, payload.section_id, payload.display)

    try:
        url = prepare_link_url(payload.link_type, payload.url, payload.title)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    link = Link(
        profile_id=profile.id,
        title=payload.title,
        url=url,
        link_type=payload.link_type,
        display=payload.display,
        section_id=payload.section_id,
        thumbnail_url=payload.thumbnail_url,
        icon=payload.icon,
        animation=payload.animation,
        is_active=payload.is_active,
        is_featured=False if payload.link_type == "header" else payload.is_featured,
        position=position,
        visible_from=payload.visible_from,
        visible_until=payload.visible_until,
        lock_code_hash=(
            None
            if payload.link_type == "header"
            else (hash_password(payload.lock_code) if payload.lock_code else None)
        ),
    )
    _refresh_release(link)
    db.add(link)
    db.commit()
    db.refresh(link)
    return _link_out(link)


@router.patch("/{link_id}", response_model=LinkOut)
def update_link(
    link_id: UUID,
    payload: LinkUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> LinkOut:
    profile = get_user_profile(db, current_user)
    link = db.query(Link).filter(Link.id == link_id, Link.profile_id == profile.id).first()
    if link is None:
        raise HTTPException(status_code=404, detail="Link not found")

    data = payload.model_dump(exclude_unset=True)
    for field in (
        "title",
        "thumbnail_url",
        "icon",
        "animation",
        "is_active",
        "is_featured",
        "link_type",
    ):
        if field in data:
            setattr(link, field, data[field])

    if "display" in data and data["display"] != link.display:
        new_display = data["display"]
        if new_display == "icon" and (link.link_type or "url") != "url":
            raise HTTPException(status_code=400, detail="Only plain URL links can be shown as icons")
        link.display = new_display
        # Icons live outside sections; either way the link lands at the end of its new place.
        link.section_id = None
        link.position = _end_position(db, profile.id, None, new_display)
        if new_display == "icon":
            link.is_featured = False
            link.lock_code_hash = None
            link.animation = "none"
    elif "section_id" in data and data["section_id"] != link.section_id:
        if link.display == "icon" and data["section_id"] is not None:
            raise HTTPException(status_code=400, detail="Icons cannot be placed in a section")
        target = data["section_id"]
        if target is not None:
            _owned_section(db, profile.id, target)
        # Moving between containers: land at the end of the new one.
        link.position = _end_position(db, profile.id, target)
        link.section_id = target

    if data.get("clear_thumbnail"):
        link.thumbnail_url = None
    if data.get("clear_icon"):
        link.icon = None

    if data.get("clear_schedule"):
        link.visible_from = None
        link.visible_until = None
    else:
        if "visible_from" in data:
            link.visible_from = data["visible_from"]
        if "visible_until" in data:
            link.visible_until = data["visible_until"]

    if data.get("clear_lock_code") or link.link_type == "header":
        link.lock_code_hash = None
    elif data.get("lock_code"):
        link.lock_code_hash = hash_password(data["lock_code"])

    next_type = link.link_type or "url"
    next_title = link.title
    next_url = data["url"] if "url" in data else link.url
    try:
        link.url = prepare_link_url(next_type, next_url, next_title)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    if next_type != "release":
        link.release_data = None
    elif (
        not link.release_data
        or link.release_data.get("source_url") != link.url
        or not link.release_data.get("title")  # last lookup failed: try again
    ):
        _refresh_release(link)

    if link.link_type == "header":
        link.is_featured = False
    if link.display == "icon":
        if (link.link_type or "url") != "url":
            raise HTTPException(status_code=400, detail="Only plain URL links can be shown as icons")
        link.is_featured = False
        link.lock_code_hash = None
        link.section_id = None

    db.commit()
    db.refresh(link)
    return _link_out(link)


@router.delete("/{link_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_link(
    link_id: UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> None:
    profile = get_user_profile(db, current_user)
    link = db.query(Link).filter(Link.id == link_id, Link.profile_id == profile.id).first()
    if link is None:
        raise HTTPException(status_code=404, detail="Link not found")
    if profile.redirect_link_id == link.id:
        profile.redirect_link_id = None
    db.delete(link)
    db.commit()


@router.put("/reorder", response_model=list[LinkOut])
def reorder_links(
    payload: LinkReorderRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[LinkOut]:
    profile = get_user_profile(db, current_user)
    links = {str(l.id): l for l in db.query(Link).filter(Link.profile_id == profile.id).all()}
    for item in payload.items:
        link = links.get(str(item.id))
        if link:
            link.position = item.position
    db.commit()
    ordered = sorted(links.values(), key=lambda l: l.position)
    return [_link_out(l) for l in ordered]
