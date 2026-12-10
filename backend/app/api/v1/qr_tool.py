"""Free QR code generator (/qr-code-generator): public, anonymous and stateless."""

import time
from collections import defaultdict, deque
from typing import Literal
from urllib.parse import urlparse

from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel, Field

from app.services.geo import proxied_client_ip
from app.services.qr import generate_data_qr

router = APIRouter(prefix="/public", tags=["public"])

HEX = r"^#[0-9a-fA-F]{6}$"
PER_MINUTE = 60
_hits: dict[str, deque[float]] = defaultdict(deque)


class QrRequest(BaseModel):
    url: str = Field(min_length=1, max_length=1000)
    fmt: Literal["png", "svg"] = "png"
    fg: str = Field(default="#000000", pattern=HEX)
    bg: str = Field(default="#ffffff", pattern=HEX)


def _throttle(ip: str) -> None:
    # Per process, which is enough to stop a runaway script on a cheap, stateless endpoint.
    now = time.monotonic()
    if len(_hits) > 10_000:
        _hits.clear()
    window = _hits[ip]
    while window and now - window[0] > 60:
        window.popleft()
    if len(window) >= PER_MINUTE:
        raise HTTPException(status_code=429, detail="Too many QR codes. Please wait a minute.")
    window.append(now)


@router.post("/qr")
def public_qr(payload: QrRequest, request: Request) -> Response:
    parsed = urlparse(payload.url.strip())
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        raise HTTPException(status_code=400, detail="Enter a full web address, starting with https://")
    _throttle(proxied_client_ip(request) or "unknown")
    content = generate_data_qr(payload.url.strip(), fill_color=payload.fg, back_color=payload.bg, fmt=payload.fmt)
    return Response(content=content, media_type="image/svg+xml" if payload.fmt == "svg" else "image/png")
