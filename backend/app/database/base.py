"""
SQLAlchemy declarative base module.

All ORM models must inherit from `Base` defined here so that Alembic
and metadata creation can discover them consistently.
"""

from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    """Base class for all SQLAlchemy ORM models."""

    pass
