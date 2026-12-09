from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ApiKeyCreate(BaseModel):
    name: str | None = Field(default=None, max_length=80)


class ApiKeyOut(BaseModel):
    id: UUID
    name: str
    prefix: str
    last_used_at: datetime | None
    created_at: datetime

    model_config = {"from_attributes": True}


class ApiKeyCreatedOut(ApiKeyOut):
    """Returned only on create — includes the raw secret once."""

    key: str
