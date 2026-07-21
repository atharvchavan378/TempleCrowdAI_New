"""
Shared enumerations used across ORM models and Pydantic schemas.
"""

import enum


class UserRole(str, enum.Enum):
    """Roles available within TempleCrowdAI."""

    ADMIN = "admin"
    TEMPLE_OWNER = "temple_owner"
    VISITOR = "visitor"


class TempleStatus(str, enum.Enum):
    """Approval lifecycle status of a temple listing."""

    PENDING = "pending"
    VERIFIED = "verified"
    REJECTED = "rejected"


class TempleType(str, enum.Enum):
    """Broad classification of temple deity/tradition."""

    SHIVA = "shiva"
    VISHNU = "vishnu"
    DEVI = "devi"
    GANESHA = "ganesha"
    HANUMAN = "hanuman"
    MURUGAN = "murugan"
    AYYAPPA = "ayyappa"
    JAIN = "jain"
    BUDDHIST = "buddhist"
    GURUDWARA = "gurudwara"
    OTHER = "other"
