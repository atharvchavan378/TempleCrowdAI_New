"""
Authentication API routes: signup, login, and token refresh.
"""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.auth import LoginRequest, RefreshTokenRequest, SignupRequest, TokenResponse
from app.schemas.common import ResponseModel
from app.schemas.user import UserResponse
from app.services.auth_service import AuthService
from app.utils.response import success_response

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/signup",
    response_model=ResponseModel[UserResponse],
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user",
    description="Create a new user account as an admin, temple owner, or visitor.",
)
def signup(payload: SignupRequest, db: Session = Depends(get_db)) -> dict:
    """Register a new user account."""
    service = AuthService(db)
    user = service.signup(payload)
    return success_response(
        data=UserResponse.model_validate(user), message="User registered successfully"
    )


@router.post(
    "/login",
    response_model=ResponseModel[TokenResponse],
    summary="Authenticate a user",
    description="Validate credentials and return a JWT access/refresh token pair.",
)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> dict:
    """Authenticate a user and issue JWT tokens."""
    service = AuthService(db)
    user = service.authenticate(payload)
    tokens = service.issue_tokens(user)
    return success_response(data=tokens, message="Login successful")


@router.post(
    "/refresh",
    response_model=ResponseModel[TokenResponse],
    summary="Refresh access token",
    description="Exchange a valid refresh token for a new access/refresh token pair.",
)
def refresh_token(payload: RefreshTokenRequest, db: Session = Depends(get_db)) -> dict:
    """Issue a new token pair from a refresh token."""
    service = AuthService(db)
    tokens = service.refresh_access_token(payload.refresh_token)
    return success_response(data=tokens, message="Token refreshed successfully")
