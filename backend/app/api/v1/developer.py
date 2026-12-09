"""Public developer API for short links. Authenticated with Bearer blk_… API keys."""

from uuid import UUID

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from app.core.deps import get_api_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.short_link import (
    ShortLinkCreate,
    ShortLinkOut,
    ShortLinkStatsOut,
    ShortLinkUpdate,
)
from app.services import short_link_ops as ops

router = APIRouter(prefix="/api", tags=["developer-api"])


@router.post("/short-links", response_model=ShortLinkOut, status_code=status.HTTP_201_CREATED)
def api_create_short_link(
    payload: ShortLinkCreate,
    current_user: User = Depends(get_api_user),
    db: Session = Depends(get_db),
) -> ShortLinkOut:
    return ops.create_for_user(db, current_user, payload)


@router.get("/short-links", response_model=list[ShortLinkOut])
def api_list_short_links(
    current_user: User = Depends(get_api_user),
    db: Session = Depends(get_db),
) -> list[ShortLinkOut]:
    return ops.list_for_user(db, current_user)


@router.get("/short-links/{link_id}", response_model=ShortLinkOut)
def api_get_short_link(
    link_id: UUID,
    current_user: User = Depends(get_api_user),
    db: Session = Depends(get_db),
) -> ShortLinkOut:
    link = ops.get_owned_link(db, current_user, link_id)
    counts = ops.click_counts(db, [link.id])
    return ops.to_out(link, counts.get(link.id, 0))


@router.patch("/short-links/{link_id}", response_model=ShortLinkOut)
def api_update_short_link(
    link_id: UUID,
    payload: ShortLinkUpdate,
    current_user: User = Depends(get_api_user),
    db: Session = Depends(get_db),
) -> ShortLinkOut:
    return ops.update_for_user(db, current_user, link_id, payload)


@router.delete("/short-links/{link_id}", status_code=status.HTTP_204_NO_CONTENT)
def api_delete_short_link(
    link_id: UUID,
    current_user: User = Depends(get_api_user),
    db: Session = Depends(get_db),
) -> None:
    ops.delete_for_user(db, current_user, link_id)


@router.get("/short-links/{link_id}/stats", response_model=ShortLinkStatsOut)
def api_short_link_stats(
    link_id: UUID,
    days: int = Query(default=30, ge=1, le=365),
    current_user: User = Depends(get_api_user),
    db: Session = Depends(get_db),
) -> ShortLinkStatsOut:
    return ops.stats_for_user(db, current_user, link_id, days)
