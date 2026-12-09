"""Shared short-link CRUD used by dashboard (/me) and developer API (/api) routes."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone
from uuid import UUID

from fastapi import HTTPException
from sqlalchemy import Date, cast, func
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.short_link import ShortLink, ShortLinkClick
from app.models.user import User
from app.schemas.short_link import (
    ShortLinkCreate,
    ShortLinkDailyClicks,
    ShortLinkOut,
    ShortLinkStatCount,
    ShortLinkStatsOut,
    ShortLinkUpdate,
)
from app.services.safe_browsing import UNSAFE_MESSAGE, find_unsafe_urls
from app.services.short_links import allocate_code, apply_utm, code_available, pick_destination


def short_url(code: str) -> str:
    return f"{settings.short_base_url}/{code}"


def final_url(
    link: ShortLink,
    *,
    device: str | None = None,
    country: str | None = None,
) -> str:
    base = pick_destination(
        destination_url=link.destination_url,
        rule_mobile_url=getattr(link, "rule_mobile_url", None),
        rule_desktop_url=getattr(link, "rule_desktop_url", None),
        geo_rules=getattr(link, "geo_rules", None),
        device=device,
        country=country,
    )
    return apply_utm(
        base,
        utm_source=link.utm_source,
        utm_medium=link.utm_medium,
        utm_campaign=link.utm_campaign,
        utm_term=link.utm_term,
        utm_content=link.utm_content,
    )


def to_out(link: ShortLink, clicks: int = 0) -> ShortLinkOut:
    return ShortLinkOut(
        id=link.id,
        code=link.code,
        title=link.title,
        destination_url=link.destination_url,
        final_url=final_url(link),
        short_url=short_url(link.code),
        utm_source=link.utm_source,
        utm_medium=link.utm_medium,
        utm_campaign=link.utm_campaign,
        utm_term=link.utm_term,
        utm_content=link.utm_content,
        rule_mobile_url=getattr(link, "rule_mobile_url", None),
        rule_desktop_url=getattr(link, "rule_desktop_url", None),
        geo_rules=getattr(link, "geo_rules", None),
        is_active=link.is_active,
        clicks=clicks,
        created_at=link.created_at,
        updated_at=link.updated_at,
    )


def click_counts(db: Session, link_ids: list[UUID]) -> dict[UUID, int]:
    if not link_ids:
        return {}
    rows = (
        db.query(ShortLinkClick.short_link_id, func.count(ShortLinkClick.id))
        .filter(ShortLinkClick.short_link_id.in_(link_ids))
        .group_by(ShortLinkClick.short_link_id)
        .all()
    )
    return {row[0]: row[1] for row in rows}


def reject_unsafe(*urls: str | None) -> None:
    if find_unsafe_urls([u for u in urls if u]):
        raise HTTPException(status_code=400, detail=UNSAFE_MESSAGE)


def get_owned_link(db: Session, user: User, link_id: UUID) -> ShortLink:
    link = (
        db.query(ShortLink)
        .filter(ShortLink.id == link_id, ShortLink.user_id == user.id)
        .first()
    )
    if link is None:
        raise HTTPException(status_code=404, detail="Short link not found")
    return link


def list_for_user(db: Session, user: User) -> list[ShortLinkOut]:
    links = (
        db.query(ShortLink)
        .filter(ShortLink.user_id == user.id)
        .order_by(ShortLink.created_at.desc())
        .all()
    )
    counts = click_counts(db, [link.id for link in links])
    return [to_out(link, counts.get(link.id, 0)) for link in links]


def create_for_user(db: Session, user: User, payload: ShortLinkCreate) -> ShortLinkOut:
    reject_unsafe(
        payload.destination_url,
        payload.rule_mobile_url,
        payload.rule_desktop_url,
        *(payload.geo_rules or {}).values(),
    )
    try:
        code = allocate_code(db, payload.code)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    link = ShortLink(
        user_id=user.id,
        code=code,
        title=payload.title,
        destination_url=payload.destination_url,
        utm_source=payload.utm_source,
        utm_medium=payload.utm_medium,
        utm_campaign=payload.utm_campaign,
        utm_term=payload.utm_term,
        utm_content=payload.utm_content,
        rule_mobile_url=payload.rule_mobile_url,
        rule_desktop_url=payload.rule_desktop_url,
        geo_rules=payload.geo_rules,
        is_active=payload.is_active,
    )
    db.add(link)
    db.commit()
    db.refresh(link)
    return to_out(link, 0)


def update_for_user(db: Session, user: User, link_id: UUID, payload: ShortLinkUpdate) -> ShortLinkOut:
    link = get_owned_link(db, user, link_id)
    data = payload.model_dump(exclude_unset=True)
    reject_unsafe(
        data.get("destination_url"),
        data.get("rule_mobile_url"),
        data.get("rule_desktop_url"),
        *(data.get("geo_rules") or {}).values(),
    )

    if "code" in data and data["code"] and data["code"] != link.code:
        if not code_available(db, data["code"], exclude_id=link.id):
            raise HTTPException(status_code=400, detail="This code is already taken.")
        link.code = data["code"]

    if "destination_url" in data and data["destination_url"]:
        link.destination_url = data["destination_url"]

    if data.get("clear_title"):
        link.title = None
    elif "title" in data:
        title = data["title"]
        link.title = title.strip() if isinstance(title, str) and title.strip() else None

    if data.get("clear_utm"):
        link.utm_source = None
        link.utm_medium = None
        link.utm_campaign = None
        link.utm_term = None
        link.utm_content = None
    else:
        for field in ("utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"):
            if field in data:
                value = data[field]
                setattr(link, field, value.strip() if isinstance(value, str) and value.strip() else None)

    if data.get("clear_rule_mobile_url"):
        link.rule_mobile_url = None
    elif "rule_mobile_url" in data:
        link.rule_mobile_url = data["rule_mobile_url"]

    if data.get("clear_rule_desktop_url"):
        link.rule_desktop_url = None
    elif "rule_desktop_url" in data:
        link.rule_desktop_url = data["rule_desktop_url"]

    if data.get("clear_geo_rules"):
        link.geo_rules = None
    elif "geo_rules" in data:
        link.geo_rules = data["geo_rules"]

    if "is_active" in data and data["is_active"] is not None:
        link.is_active = data["is_active"]

    db.commit()
    db.refresh(link)
    counts = click_counts(db, [link.id])
    return to_out(link, counts.get(link.id, 0))


def delete_for_user(db: Session, user: User, link_id: UUID) -> None:
    link = get_owned_link(db, user, link_id)
    db.delete(link)
    db.commit()


def stats_for_user(db: Session, user: User, link_id: UUID, days: int) -> ShortLinkStatsOut:
    link = get_owned_link(db, user, link_id)
    now = datetime.now(timezone.utc)
    since = (now - timedelta(days=days - 1)).replace(hour=0, minute=0, second=0, microsecond=0)
    base = [ShortLinkClick.short_link_id == link.id, ShortLinkClick.created_at >= since]

    total = db.query(func.count(ShortLinkClick.id)).filter(*base).scalar() or 0

    day_col = cast(ShortLinkClick.created_at, Date)
    per_day = {
        str(d): n
        for d, n in db.query(day_col, func.count(ShortLinkClick.id)).filter(*base).group_by(day_col).all()
    }
    daily = []
    for i in range(days):
        d = (since + timedelta(days=i)).date().isoformat()
        daily.append(ShortLinkDailyClicks(date=d, clicks=per_day.get(d, 0)))

    def top(column, empty_label: str, limit: int = 8) -> list[ShortLinkStatCount]:
        rows = (
            db.query(column, func.count(ShortLinkClick.id))
            .filter(*base)
            .group_by(column)
            .order_by(func.count(ShortLinkClick.id).desc())
            .limit(limit)
            .all()
        )
        return [ShortLinkStatCount(label=(v or empty_label), count=n) for v, n in rows]

    return ShortLinkStatsOut(
        days=days,
        total=total,
        daily=daily,
        countries=top(ShortLinkClick.country, "Unknown"),
        devices=top(ShortLinkClick.device, "unknown"),
        referrers=top(ShortLinkClick.referrer, "Direct"),
    )
