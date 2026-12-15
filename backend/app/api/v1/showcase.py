"""Consent of verified profiles to appear on Bitlink's landing and promotion.

The "you're verified" email carries two buttons (accept / decline). Each opens a page here that
asks to confirm with a POST: mail servers open every link to scan it, so a GET never records.
Superadmins see every answer in /admin/showcase.
"""

import html
from datetime import datetime, timezone
from uuid import UUID

from fastapi import APIRouter, Depends, Form, Query, Request
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from app.api.v1.emails import _page
from app.core.deps import get_current_superuser
from app.db.session import get_db
from app.models.profile import Profile
from app.models.showcase import SHOWCASE_ANSWERS, ShowcaseConsent
from app.models.user import User
from app.services.email_templates import pick_language
from app.services.geo import proxied_client_ip
from app.services.mailer import valid_showcase_token

router = APIRouter(tags=["showcase"])

_COPY = {
    "en": {
        "title": "Appear on Bitlink",
        "ask": (
            "We'd like to feature your verified profile on the Bitlink website and in our promotion "
            "(social media, ads, newsletters): your name, your profile photo and a link to your page. "
            "It's another way for new people to find you."
        ),
        "accepted": "Yes, you can feature me",
        "declined": "No, I'd rather not",
        "current": "Your current answer: {answer}.",
        "done_accepted": "Thank you! We've noted that we can feature your profile. Changed your mind? Open the link in the email again and pick the other option.",
        "done_declined": "Noted: we won't feature your profile on our website or in our promotion. Changed your mind? Open the link in the email again.",
        "invalid": "This link is not valid.",
    },
    "es": {
        "title": "Aparecer en Bitlink",
        "ask": (
            "Nos gustaría mostrar tu perfil verificado en la web de Bitlink y en nuestra promoción "
            "(redes sociales, anuncios, newsletters): tu nombre, tu foto de perfil y un enlace a tu página. "
            "Es otra forma de que nuevas personas lleguen a ti."
        ),
        "accepted": "Sí, pueden mostrarme",
        "declined": "No, prefiero que no",
        "current": "Tu respuesta actual: {answer}.",
        "done_accepted": "¡Gracias! Anotamos que podemos mostrar tu perfil. ¿Cambiaste de opinión? Vuelve a abrir el enlace del email y elige la otra opción.",
        "done_declined": "Anotado: no mostraremos tu perfil en nuestra web ni en nuestra promoción. ¿Cambiaste de opinión? Vuelve a abrir el enlace del email.",
        "invalid": "Este enlace no es válido.",
    },
    "pt": {
        "title": "Aparecer no Bitlink",
        "ask": (
            "Gostaríamos de mostrar seu perfil verificado no site do Bitlink e na nossa divulgação "
            "(redes sociais, anúncios, newsletters): seu nome, sua foto de perfil e um link para sua página. "
            "É mais uma forma de novas pessoas chegarem até você."
        ),
        "accepted": "Sim, podem me mostrar",
        "declined": "Não, prefiro que não",
        "current": "Sua resposta atual: {answer}.",
        "done_accepted": "Obrigado! Anotamos que podemos mostrar seu perfil. Mudou de ideia? Abra o link do email de novo e escolha a outra opção.",
        "done_declined": "Anotado: não vamos mostrar seu perfil no nosso site nem na nossa divulgação. Mudou de ideia? Abra o link do email de novo.",
        "invalid": "Este link não é válido.",
    },
}

_BUTTON = (
    '<button type="submit" name="a" value="{value}" style="margin:8px 8px 0 0;padding:12px 22px;'
    "border-radius:999px;font-size:15px;font-weight:700;cursor:pointer;{style}\">{label}</button>"
)
_PRIMARY = "border:0;background:#6d28d9;color:#fff"
_SECONDARY = "border:1px solid #d6d0ee;background:#fff;color:#374151"


def _profile_from_token(db: Session, u: str, t: str) -> Profile | None:
    try:
        user_id = UUID(u)
    except ValueError:
        return None
    if not valid_showcase_token(user_id, t):
        return None
    return db.query(Profile).filter(Profile.user_id == user_id).first()


def _form(u: str, t: str, lang: str, chosen: str) -> str:
    c = _COPY[lang]
    buttons = "".join(
        _BUTTON.format(
            value=answer,
            style=_PRIMARY if answer == chosen else _SECONDARY,
            label=html.escape(c[answer]),
        )
        for answer in SHOWCASE_ANSWERS
    )
    return (
        '<form method="post"><input type="hidden" name="u" value="{u}"><input type="hidden" name="t" value="{t}">'
        '<input type="hidden" name="l" value="{l}">{buttons}</form>'
    ).format(u=html.escape(u), t=html.escape(t), l=lang, buttons=buttons)


@router.get("/email/showcase", response_class=HTMLResponse, include_in_schema=False)
def showcase_page(
    u: str = Query(""),
    t: str = Query(""),
    a: str = Query("accepted"),
    l: str = Query("en"),
    db: Session = Depends(get_db),
) -> HTMLResponse:
    lang = pick_language(l)
    c = _COPY[lang]
    profile = _profile_from_token(db, u, t)
    if profile is None:
        return _page(lang, c["invalid"], title=c["title"])
    message = c["ask"]
    if profile.showcase_consent in SHOWCASE_ANSWERS:
        message += " " + c["current"].format(answer=c[profile.showcase_consent])
    chosen = a if a in SHOWCASE_ANSWERS else "accepted"
    return _page(lang, message, _form(u, t, lang, chosen), title=c["title"])


@router.post("/email/showcase", response_class=HTMLResponse, include_in_schema=False)
def record_showcase_answer(
    request: Request,
    u: str = Form(""),
    t: str = Form(""),
    a: str = Form(""),
    l: str = Form("en"),
    db: Session = Depends(get_db),
) -> HTMLResponse:
    lang = pick_language(l)
    c = _COPY[lang]
    profile = _profile_from_token(db, u, t)
    if profile is None or a not in SHOWCASE_ANSWERS:
        return _page(lang, c["invalid"], title=c["title"])
    now = datetime.now(timezone.utc)
    profile.showcase_consent = a
    profile.showcase_consent_at = now
    db.add(
        ShowcaseConsent(
            profile_id=profile.id,
            answer=a,
            source="email",
            language=lang,
            ip=(proxied_client_ip(request) or "")[:64] or None,
            user_agent=(request.headers.get("user-agent") or "")[:300] or None,
            created_at=now,
        )
    )
    db.commit()
    return _page(lang, c[f"done_{a}"], title=c["title"])


# ---------------------------------------------------------------- superadmin

admin = APIRouter(prefix="/admin/showcase", tags=["admin"])


class ShowcaseAnswer(BaseModel):
    answer: str
    created_at: datetime
    ip: str | None


class ShowcaseItem(BaseModel):
    user_id: UUID
    profile_id: UUID
    email: str
    username: str
    display_name: str
    avatar_url: str | None
    is_verified: bool
    verification_type: str | None
    verified_at: datetime | None
    answer: str | None
    answered_at: datetime | None
    history: list[ShowcaseAnswer]


class ShowcaseList(BaseModel):
    items: list[ShowcaseItem]
    total: int
    page: int
    page_size: int
    accepted: int
    declined: int
    unanswered: int


@admin.get("", response_model=ShowcaseList)
def list_showcase_answers(
    answer: str | None = Query(None, description="accepted | declined | unanswered"),
    q: str | None = Query(None, description="email or username"),
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
    _: User = Depends(get_current_superuser),
    db: Session = Depends(get_db),
) -> ShowcaseList:
    """Verified profiles and anyone who ever answered, with their current answer and its history."""
    base = db.query(Profile, User.email).join(User, User.id == Profile.user_id).filter(
        or_(Profile.is_verified.is_(True), Profile.showcase_consent.is_not(None))
    )
    counts = dict(
        base.with_entities(Profile.showcase_consent, func.count(Profile.id))
        .group_by(Profile.showcase_consent)
        .all()
    )

    query = base
    if answer in SHOWCASE_ANSWERS:
        query = query.filter(Profile.showcase_consent == answer)
    elif answer == "unanswered":
        query = query.filter(Profile.showcase_consent.is_(None))
    if q and q.strip():
        term = f"%{q.strip().lower().lstrip('@')}%"
        query = query.filter(or_(func.lower(User.email).like(term), func.lower(Profile.username).like(term)))
    total = query.count()
    rows = (
        query.order_by(
            Profile.showcase_consent_at.desc().nulls_last(),
            Profile.verified_at.desc().nulls_last(),
        )
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )

    history: dict[UUID, list[ShowcaseAnswer]] = {}
    ids = [p.id for p, _ in rows]
    if ids:
        for event in (
            db.query(ShowcaseConsent)
            .filter(ShowcaseConsent.profile_id.in_(ids))
            .order_by(ShowcaseConsent.created_at.desc())
            .all()
        ):
            history.setdefault(event.profile_id, []).append(
                ShowcaseAnswer(answer=event.answer, created_at=event.created_at, ip=event.ip)
            )

    return ShowcaseList(
        items=[
            ShowcaseItem(
                user_id=p.user_id,
                profile_id=p.id,
                email=email,
                username=p.username,
                display_name=p.display_name,
                avatar_url=p.avatar_url,
                is_verified=p.is_verified,
                verification_type=p.verification_type if p.is_verified else None,
                verified_at=p.verified_at if p.is_verified else None,
                answer=p.showcase_consent,
                answered_at=p.showcase_consent_at,
                history=history.get(p.id, []),
            )
            for p, email in rows
        ],
        total=total,
        page=page,
        page_size=page_size,
        accepted=counts.get("accepted", 0),
        declined=counts.get("declined", 0),
        unanswered=counts.get(None, 0),
    )
