"""
Admin API routes: temple approval workflow and user management.
Restricted to users with the 'admin' role.
"""

import math

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.deps import require_admin
from app.database.session import get_db
from app.models.enums import UserRole
from app.models.user import User
from app.schemas.common import PaginatedData, PaginationMeta, ResponseModel
from app.schemas.temple import TempleRejectRequest, TempleResponse
from app.schemas.user import (
    UserResponse,
    UserRoleUpdateRequest,
    UserStatusUpdateRequest,
)
from app.services.admin_service import AdminService
from app.services.user_service import UserService
from app.utils.response import success_response

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.put(
    "/temples/{temple_id}/approve",
    response_model=ResponseModel[TempleResponse],
    summary="Approve a temple",
    description="Mark a pending temple as verified.",
)
def approve_temple(
    temple_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> dict:
    """Approve a pending temple listing."""
    service = AdminService(db)
    temple = service.approve_temple(temple_id)
    return success_response(
        data=TempleResponse.model_validate(temple), message="Temple approved successfully"
    )


@router.put(
    "/temples/{temple_id}/reject",
    response_model=ResponseModel[TempleResponse],
    summary="Reject a temple",
    description="Mark a temple as rejected, providing a reason.",
)
def reject_temple(
    temple_id: int,
    payload: TempleRejectRequest,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> dict:
    """Reject a temple listing with a stated reason."""
    service = AdminService(db)
    temple = service.reject_temple(temple_id, payload.reason)
    return success_response(
        data=TempleResponse.model_validate(temple), message="Temple rejected"
    )


@router.get(
    "/users",
    response_model=ResponseModel[PaginatedData[UserResponse]],
    summary="List all users",
    description="Return a paginated list of all registered users.",
)
def list_users(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> dict:
    """List all users with pagination."""
    service = UserService(db)
    users, total = service.list_users(page, page_size)
    total_pages = math.ceil(total / page_size) if total else 0
    data = PaginatedData(
        items=[UserResponse.model_validate(u) for u in users],
        meta=PaginationMeta(total=total, page=page, page_size=page_size, total_pages=total_pages),
    )
    return success_response(data=data)


@router.put(
    "/users/{user_id}/role",
    response_model=ResponseModel[UserResponse],
    summary="Update a user's role",
    description="Change a user's role to admin, temple_owner, or visitor.",
)
def update_user_role(
    user_id: int,
    payload: UserRoleUpdateRequest,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> dict:
    """Update a user's role."""
    service = UserService(db)
    user = service.update_role(user_id, payload.role)
    return success_response(
        data=UserResponse.model_validate(user), message="User role updated successfully"
    )


@router.put(
    "/users/{user_id}/status",
    response_model=ResponseModel[UserResponse],
    summary="Activate or deactivate a user",
    description="Enable or disable a user's ability to log in.",
)
def update_user_status(
    user_id: int,
    payload: UserStatusUpdateRequest,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> dict:
    """Update a user's active status."""
    service = UserService(db)
    user = service.update_status(user_id, payload.is_active)
    return success_response(
        data=UserResponse.model_validate(user), message="User status updated successfully"
    )


@router.delete(
    "/users/{user_id}",
    response_model=ResponseModel[None],
    summary="Delete a user",
    description="Permanently delete a user account and all associated temples.",
)
def delete_user(
    user_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> dict:
    """Permanently delete a user account."""
    service = UserService(db)
    service.delete_user(user_id)
    return success_response(data=None, message="User deleted successfully")
