"""
User profile API routes.
"""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.database.session import get_db
from app.models.user import User
from app.schemas.common import ResponseModel
from app.schemas.user import UserResponse, UserUpdateRequest
from app.services.user_service import UserService
from app.utils.response import success_response

router = APIRouter(prefix="/users", tags=["Users"])


@router.get(
    "/me",
    response_model=ResponseModel[UserResponse],
    summary="Get current user profile",
    description="Return the profile of the currently authenticated user.",
)
def get_my_profile(current_user: User = Depends(get_current_user)) -> dict:
    """Return the authenticated user's own profile."""
    return success_response(data=UserResponse.model_validate(current_user))


@router.put(
    "/me",
    response_model=ResponseModel[UserResponse],
    status_code=status.HTTP_200_OK,
    summary="Update current user profile",
    description="Update the full name and/or phone number of the authenticated user.",
)
def update_my_profile(
    payload: UserUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    """Update the authenticated user's own profile."""
    service = UserService(db)
    updated_user = service.update_profile(current_user, payload)
    return success_response(
        data=UserResponse.model_validate(updated_user), message="Profile updated successfully"
    )
