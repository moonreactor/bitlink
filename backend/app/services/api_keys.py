"""API key generation and lookup. Secrets are shown once; only sha256 hashes are stored."""

from __future__ import annotations

import hashlib
import secrets
from datetime import datetime, timezone
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.api_key import ApiKey
from app.models.user import User

API_KEY_PREFIX = "blk_"
MAX_ACTIVE_KEYS = 5
# Visible tip after the prefix (e.g. blk_a1b2c3d4).
PREFIX_SECRET_CHARS = 8


def _hash_key(raw: str) -> str:
    return hashlib.sha256(raw.encode()).hexdigest()


def generate_raw_key() -> str:
    return f"{API_KEY_PREFIX}{secrets.token_urlsafe(32)}"


def create_api_key(db: Session, user: User, name: str = "Default") -> tuple[ApiKey, str]:
    """Persist a new key and return (row, raw_secret). The raw secret is never stored."""
    active = (
        db.query(ApiKey)
        .filter(ApiKey.user_id == user.id, ApiKey.revoked_at.is_(None))
        .count()
    )
    if active >= MAX_ACTIVE_KEYS:
        raise ValueError(f"You can have at most {MAX_ACTIVE_KEYS} active API keys.")

    raw = generate_raw_key()
    row = ApiKey(
        user_id=user.id,
        name=(name or "Default").strip()[:80] or "Default",
        prefix=raw[: len(API_KEY_PREFIX) + PREFIX_SECRET_CHARS],
        key_hash=_hash_key(raw),
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return row, raw


def list_active_keys(db: Session, user_id: UUID) -> list[ApiKey]:
    return (
        db.query(ApiKey)
        .filter(ApiKey.user_id == user_id, ApiKey.revoked_at.is_(None))
        .order_by(ApiKey.created_at.desc())
        .all()
    )


def revoke_api_key(db: Session, user_id: UUID, key_id: UUID) -> bool:
    row = (
        db.query(ApiKey)
        .filter(ApiKey.id == key_id, ApiKey.user_id == user_id, ApiKey.revoked_at.is_(None))
        .first()
    )
    if row is None:
        return False
    row.revoked_at = datetime.now(timezone.utc)
    db.commit()
    return True


def resolve_api_key(db: Session, raw: str) -> tuple[User, ApiKey] | None:
    """Return (user, key) if the bearer token is a valid, non-revoked API key with access."""
    if not raw.startswith(API_KEY_PREFIX):
        return None
    row = db.query(ApiKey).filter(ApiKey.key_hash == _hash_key(raw)).first()
    if row is None or row.revoked_at is not None:
        return None
    user = db.get(User, row.user_id)
    if user is None or not user.is_active or not user.api_access_enabled:
        return None
    row.last_used_at = datetime.now(timezone.utc)
    db.commit()
    return user, row
