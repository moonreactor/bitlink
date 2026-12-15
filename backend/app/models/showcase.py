import uuid
from datetime import datetime, timezone

from sqlalchemy import DateTime, ForeignKey, String, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base

SHOWCASE_ANSWERS = ("accepted", "declined")


class ShowcaseConsent(Base):
    """Every answer a profile owner gave about appearing on Bitlink's landing and promotion.

    The current answer is copied to ``profiles.showcase_consent``; this table is the record of
    when and from where each answer was given (an owner can change their mind).
    """

    __tablename__ = "showcase_consents"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    profile_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("profiles.id", ondelete="CASCADE"), nullable=False, index=True
    )
    answer: Mapped[str] = mapped_column(String(10), nullable=False)
    # email = from the buttons in the "you're verified" email.
    source: Mapped[str] = mapped_column(String(20), nullable=False, default="email")
    language: Mapped[str | None] = mapped_column(String(2), nullable=True)
    ip: Mapped[str | None] = mapped_column(String(64), nullable=True)
    user_agent: Mapped[str | None] = mapped_column(String(300), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        server_default=func.now(),
        nullable=False,
        index=True,
    )
