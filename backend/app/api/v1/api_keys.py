"""Dashboard endpoints for managing developer API keys (JWT auth)."""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.deps import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.api_key import ApiKeyCreate, ApiKeyCreatedOut, ApiKeyOut
from app.services import api_keys as api_key_service

router = APIRouter(tags=["api-keys"])


@router.get("/me/api-keys", response_model=list[ApiKeyOut])
def list_my_api_keys(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[ApiKeyOut]:
    if not current_user.api_access_enabled:
        raise HTTPException(status_code=403, detail="API access is not enabled for this account")
    return [ApiKeyOut.model_validate(k) for k in api_key_service.list_active_keys(db, current_user.id)]


@router.post("/me/api-keys", response_model=ApiKeyCreatedOut, status_code=status.HTTP_201_CREATED)
def create_my_api_key(
    payload: ApiKeyCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> ApiKeyCreatedOut:
    if not current_user.api_access_enabled:
        raise HTTPException(status_code=403, detail="API access is not enabled for this account")
    try:
        row, raw = api_key_service.create_api_key(db, current_user, name=payload.name or "Default")
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return ApiKeyCreatedOut(
        id=row.id,
        name=row.name,
        prefix=row.prefix,
        last_used_at=row.last_used_at,
        created_at=row.created_at,
        key=raw,
    )


@router.delete("/me/api-keys/{key_id}", status_code=status.HTTP_204_NO_CONTENT)
def revoke_my_api_key(
    key_id: UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> None:
    if not current_user.api_access_enabled:
        raise HTTPException(status_code=403, detail="API access is not enabled for this account")
    if not api_key_service.revoke_api_key(db, current_user.id, key_id):
        raise HTTPException(status_code=404, detail="API key not found")
