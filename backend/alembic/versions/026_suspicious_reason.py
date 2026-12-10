"""public reason for profiles flagged as suspicious

Revision ID: 026
Revises: 025
Create Date: 2026-12-10

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "026"
down_revision: Union[str, None] = "025"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("profiles", sa.Column("suspicious_reason", sa.String(length=30), nullable=True))
    op.add_column("profiles", sa.Column("suspicious_reason_text", sa.String(length=200), nullable=True))


def downgrade() -> None:
    op.drop_column("profiles", "suspicious_reason_text")
    op.drop_column("profiles", "suspicious_reason")
