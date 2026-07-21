"""
Authentication service layer: signup, login, and token refresh logic.
"""

from jose import JWTError
from sqlalchemy.orm import Session

from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)
from app.models.user import User
from app.schemas.auth import LoginRequest, SignupRequest, TokenResponse
from app.utils.exceptions import ConflictException, UnauthorizedException


class AuthService:
    """Encapsulates business logic for user authentication."""

    def __init__(self, db: Session):
        self.db = db

    def signup(self, payload: SignupRequest) -> User:
        """
        Register a new user after ensuring the email and phone are unique.

        Raises:
            ConflictException: If the email or phone is already registered.
        """
        existing_email = self.db.query(User).filter(User.email == payload.email).first()
        if existing_email:
            raise ConflictException("A user with this email already exists")

        existing_phone = self.db.query(User).filter(User.phone == payload.phone).first()
        if existing_phone:
            raise ConflictException("A user with this phone number already exists")

        user = User(
            full_name=payload.full_name,
            email=payload.email,
            phone=payload.phone,
            hashed_password=hash_password(payload.password),
            role=payload.role,
            is_active=True,
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def authenticate(self, payload: LoginRequest) -> User:
        """
        Validate user credentials.

        Raises:
            UnauthorizedException: If credentials are invalid or the
                account is inactive.
        """
        user = self.db.query(User).filter(User.email == payload.email).first()
        if not user or not verify_password(payload.password, user.hashed_password):
            raise UnauthorizedException("Invalid email or password")
        if not user.is_active:
            raise UnauthorizedException("User account is inactive")
        return user

    @staticmethod
    def issue_tokens(user: User) -> TokenResponse:
        """Create an access/refresh token pair for the given user."""
        access_token = create_access_token(
            subject=str(user.id), extra_claims={"role": user.role.value, "email": user.email}
        )
        refresh_token = create_refresh_token(subject=str(user.id))
        return TokenResponse(access_token=access_token, refresh_token=refresh_token)

    def refresh_access_token(self, refresh_token: str) -> TokenResponse:
        """
        Issue a new access/refresh token pair from a valid refresh token.

        Raises:
            UnauthorizedException: If the refresh token is invalid, expired,
                or does not belong to an active user.
        """
        try:
            payload = decode_token(refresh_token)
            if payload.get("type") != "refresh":
                raise UnauthorizedException("Invalid token type")
            user_id = payload.get("sub")
        except JWTError as exc:
            raise UnauthorizedException("Invalid or expired refresh token") from exc

        user = self.db.get(User, int(user_id))
        if user is None or not user.is_active:
            raise UnauthorizedException("User not found or inactive")

        return self.issue_tokens(user)
