"""verified profiles' consent to appear on Bitlink's landing and promotion

Revision ID: 027
Revises: 026
Create Date: 2026-12-15

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision: str = "027"
down_revision: Union[str, None] = "026"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("profiles", sa.Column("showcase_consent", sa.String(length=10), nullable=True))
    op.add_column("profiles", sa.Column("showcase_consent_at", sa.DateTime(timezone=True), nullable=True))
    op.create_index("ix_profiles_showcase_consent", "profiles", ["showcase_consent"])
    op.create_table(
        "showcase_consents",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "profile_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("profiles.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("answer", sa.String(length=10), nullable=False),
        sa.Column("source", sa.String(length=20), nullable=False),
        sa.Column("language", sa.String(length=2), nullable=True),
        sa.Column("ip", sa.String(length=64), nullable=True),
        sa.Column("user_agent", sa.String(length=300), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_showcase_consents_profile_id", "showcase_consents", ["profile_id"])
    op.create_index("ix_showcase_consents_created_at", "showcase_consents", ["created_at"])


def downgrade() -> None:
    op.drop_index("ix_showcase_consents_created_at", table_name="showcase_consents")
    op.drop_index("ix_showcase_consents_profile_id", table_name="showcase_consents")
    op.drop_table("showcase_consents")
    op.drop_index("ix_profiles_showcase_consent", table_name="profiles")
    op.drop_column("profiles", "showcase_consent_at")
    op.drop_column("profiles", "showcase_consent")
