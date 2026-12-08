"""music release links: per-platform data + clicks per platform

Revision ID: 024
Revises: 023
Create Date: 2026-12-07

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision: str = "024"
down_revision: Union[str, None] = "023"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("links", sa.Column("release_data", postgresql.JSONB(), nullable=True))
    op.add_column("link_clicks", sa.Column("platform", sa.String(length=24), nullable=True))


def downgrade() -> None:
    op.drop_column("link_clicks", "platform")
    op.drop_column("links", "release_data")
