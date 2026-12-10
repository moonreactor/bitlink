"""Visitor IP and country, for analytics and country rules on short links.

Country comes from a CDN header when one is in front of us (Cloudflare, Vercel), otherwise
from an offline IP database (DB-IP Country Lite, CC BY 4.0) looked up locally: visitor IPs
are never sent to a third party.
"""

from __future__ import annotations

import ipaddress
import logging
from functools import lru_cache
from pathlib import Path

from fastapi import Request

from app.core.config import settings

log = logging.getLogger(__name__)

_COUNTRY_HEADERS = ("cf-ipcountry", "x-vercel-ip-country", "x-country-code")
# Cloudflare uses XX (unknown) and T1 (Tor); neither is a country.
_NOT_COUNTRIES = {"XX", "T1", "ZZ"}


def proxied_client_ip(request: Request) -> str | None:
    """Spoof-safe client IP: X-Forwarded-For counted from the right, one entry per trusted proxy."""
    hops = settings.TRUSTED_PROXY_HOPS
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded and hops > 0:
        parts = [p.strip() for p in forwarded.split(",") if p.strip()]
        # Each trusted proxy appends the address it saw; anything left of that is client-supplied.
        if len(parts) >= hops:
            return parts[-hops]
    return request.client.host if request.client else None


def client_ip(request: Request) -> str | None:
    """Visitor IP for analytics. Our Next.js server resolves short links on the visitor's
    behalf and passes their IP in X-Visitor-IP. A client could set it too, but it only
    changes how its own visit is counted: never use this for rate limits."""
    forwarded = (request.headers.get("x-visitor-ip") or "").strip()
    if _valid_ip(forwarded):
        return forwarded
    return proxied_client_ip(request)


def visitor_country(request: Request) -> str | None:
    """ISO 3166-1 alpha-2 code (e.g. "AR"), or None when it can't be told."""
    for header in _COUNTRY_HEADERS:
        code = _clean_code(request.headers.get(header))
        if code:
            return code
    return country_for_ip(client_ip(request))


def country_for_ip(ip: str | None) -> str | None:
    if not ip or not _valid_ip(ip):
        return None
    addr = ipaddress.ip_address(ip)
    if addr.is_private or addr.is_loopback or addr.is_reserved or addr.is_link_local:
        return None
    reader = _reader()
    if reader is None:
        return None
    try:
        record = reader.get(ip)
    except Exception:  # pragma: no cover - corrupt db / odd input
        return None
    if not isinstance(record, dict):
        return None
    country = record.get("country") or record.get("registered_country") or {}
    return _clean_code(country.get("iso_code") if isinstance(country, dict) else None)


@lru_cache(maxsize=1)
def _reader():
    path = Path(settings.GEOIP_DB_PATH)
    if not path.is_file():
        log.warning("GeoIP database not found at %s: visitor countries will be unknown", path)
        return None
    import maxminddb

    return maxminddb.open_database(str(path))


def _clean_code(value: str | None) -> str | None:
    code = (value or "").strip().upper()
    if len(code) == 2 and code.isalpha() and code not in _NOT_COUNTRIES:
        return code
    return None


def _valid_ip(value: str) -> bool:
    try:
        ipaddress.ip_address(value)
        return True
    except ValueError:
        return False
