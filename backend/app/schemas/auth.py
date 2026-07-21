"""
Pydantic schemas for authentication: signup, login, and token payloads.
"""

import re

from pydantic import BaseModel, EmailStr, Field, field_validator

from app.models.enums import UserRole

PHONE_REGEX = re.compile(r"^\+?[0-9]{10,15}$")


class SignupRequest(BaseModel):
    """Payload required to register a new user."""

    full_name: str = Field(..., min_length=2, max_length=150, examples=["Ravi Kumar"])
    email: EmailStr = Field(..., examples=["ravi.kumar@example.com"])
    phone: str = Field(..., examples=["+919876543210"])
    password: str = Field(..., min_length=8, max_length=128, examples=["StrongPass123!"])
    role: UserRole = Field(default=UserRole.VISITOR, examples=["visitor"])

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        """Ensure the phone number matches an accepted numeric pattern."""
        if not PHONE_REGEX.match(value):
            raise ValueError("Phone number must be 10-15 digits, optionally prefixed with '+'")
        return value

    @field_validator("password")
    @classmethod
    def validate_password_strength(cls, value: str) -> str:
        """Ensure the password contains at least one letter and one digit."""
        if not re.search(r"[A-Za-z]", value) or not re.search(r"[0-9]", value):
            raise ValueError("Password must contain at least one letter and one digit")
        return value


class LoginRequest(BaseModel):
    """Payload required to authenticate an existing user."""

    email: EmailStr = Field(..., examples=["ravi.kumar@example.com"])
    password: str = Field(..., min_length=8, examples=["StrongPass123!"])


class TokenResponse(BaseModel):
    """JWT token pair returned after successful authentication."""

    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class RefreshTokenRequest(BaseModel):
    """Payload required to obtain a new access token."""

    refresh_token: str
