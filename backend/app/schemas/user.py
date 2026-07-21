"""
Pydantic schemas for user representation and administration.
"""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr

from app.models.enums import UserRole


class UserResponse(BaseModel):
    """Public representation of a user returned by the API."""

    id: int
    full_name: str
    email: EmailStr
    phone: str
    role: UserRole
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class UserUpdateRequest(BaseModel):
    """Payload for updating a user's own profile."""

    full_name: str | None = None
    phone: str | None = None


class UserRoleUpdateRequest(BaseModel):
    """Admin payload for changing a user's role."""

    role: UserRole


class UserStatusUpdateRequest(BaseModel):
    """Admin payload for activating/deactivating a user."""

    is_active: bool
