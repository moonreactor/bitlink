import re
import hashlib
from datetime import datetime

from user_agents import parse as parse_ua


def hash_visitor(visitor_id: str | None, user_agent: str | None, ip: str | None) -> str:
    raw = f"{visitor_id or ''}|{user_agent or ''}|{ip or ''}"
    return hashlib.sha256(raw.encode()).hexdigest()[:32]


def detect_device(user_agent: str | None) -> str:
    if not user_agent:
        return "unknown"
    ua = parse_ua(user_agent)
    if ua.is_bot:
        return "bot"
    if ua.is_mobile:
        return "mobile"
    if ua.is_tablet:
        return "tablet"
    return "desktop"


_SOURCE_TAG = re.compile(r"^[a-z0-9_-]{1,24}$")


def normalize_source(source: str | None) -> str | None:
    """A `?src=whatsapp` tag on a shared link, if it is a plain lowercase word."""
    tag = (source or "").strip().lower()
    return tag if _SOURCE_TAG.match(tag) else None


def normalize_referrer(referrer: str | None, source: str | None = None) -> str:
    # Apps such as WhatsApp send no referrer, so a tag on the link is the only way to tell them apart.
    tag = normalize_source(source)
    if tag:
        return tag
    if not referrer:
        return "direct"
    try:
        from urllib.parse import urlparse

        host = urlparse(referrer).netloc.lower()
        return host or "direct"
    except Exception:
        return "direct"


def parse_date_param(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
