"""
Temple API routes: registration, update, deletion, listing, retrieval,
search, and filtering.
"""

import math
from typing import Optional

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, require_temple_owner
from app.database.session import get_db
from app.models.enums import TempleStatus, TempleType
from app.models.user import User
from app.schemas.common import PaginatedData, PaginationMeta, ResponseModel
from app.schemas.temple import (
    TempleCreateRequest,
    TempleListItemResponse,
    TempleResponse,
    TempleUpdateRequest,
)
from app.services.temple_service import TempleService
from app.utils.response import success_response

router = APIRouter(prefix="/temples", tags=["Temples"])


@router.post(
    "",
    response_model=ResponseModel[TempleResponse],
    status_code=status.HTTP_201_CREATED,
    summary="Register a new temple",
    description="Create a new temple listing. The temple starts in 'pending' status "
    "until approved by an admin.",
)
def register_temple(
    payload: TempleCreateRequest,
    current_user: User = Depends(require_temple_owner),
    db: Session = Depends(get_db),
) -> dict:
    """Register a new temple owned by the current user."""
    service = TempleService(db)
    temple = service.create_temple(payload, current_user)
    return success_response(
        data=TempleResponse.model_validate(temple), message="Temple registered successfully"
    )


@router.get(
    "",
    response_model=ResponseModel[PaginatedData[TempleListItemResponse]],
    summary="List temples",
    description="Return a paginated list of temples, optionally filtered by status.",
)
def list_temples(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    temple_status: Optional[TempleStatus] = Query(default=None),
    db: Session = Depends(get_db),
) -> dict:
    """List temples with pagination."""
    service = TempleService(db)
    temples, total = service.list_temples(page, page_size, temple_status)
    total_pages = math.ceil(total / page_size) if total else 0
    data = PaginatedData(
        items=[TempleListItemResponse.model_validate(t) for t in temples],
        meta=PaginationMeta(total=total, page=page, page_size=page_size, total_pages=total_pages),
    )
    return success_response(data=data)


@router.get(
    "/search",
    response_model=ResponseModel[PaginatedData[TempleListItemResponse]],
    summary="Search and filter temples",
    description="Search temples by keyword and filter by type, state, city, status, "
    "and facilities such as parking or wheelchair access.",
)
def search_temples(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    keyword: Optional[str] = Query(default=None),
    temple_type: Optional[TempleType] = Query(default=None),
    state: Optional[str] = Query(default=None),
    city: Optional[str] = Query(default=None),
    temple_status: Optional[TempleStatus] = Query(default=None),
    parking: Optional[bool] = Query(default=None),
    wheelchair: Optional[bool] = Query(default=None),
    db: Session = Depends(get_db),
) -> dict:
    """Search and filter temples using multiple optional facets."""
    service = TempleService(db)
    temples, total = service.search_and_filter_temples(
        page=page,
        page_size=page_size,
        keyword=keyword,
        temple_type=temple_type,
        state=state,
        city=city,
        status_filter=temple_status,
        parking=parking,
        wheelchair=wheelchair,
    )
    total_pages = math.ceil(total / page_size) if total else 0
    data = PaginatedData(
        items=[TempleListItemResponse.model_validate(t) for t in temples],
        meta=PaginationMeta(total=total, page=page, page_size=page_size, total_pages=total_pages),
    )
    return success_response(data=data)


@router.get(
    "/{temple_id}",
    response_model=ResponseModel[TempleResponse],
    summary="Get a single temple",
    description="Retrieve full details for a single temple by its id.",
)
def get_temple(temple_id: int, db: Session = Depends(get_db)) -> dict:
    """Retrieve a single temple by id."""
    service = TempleService(db)
    temple = service.get_temple_by_id(temple_id)
    return success_response(data=TempleResponse.model_validate(temple))


@router.put(
    "/{temple_id}",
    response_model=ResponseModel[TempleResponse],
    summary="Update a temple",
    description="Update fields on an existing temple. Restricted to the temple owner "
    "or an admin.",
)
def update_temple(
    temple_id: int,
    payload: TempleUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    """Update an existing temple's details."""
    service = TempleService(db)
    temple = service.update_temple(temple_id, payload, current_user)
    return success_response(
        data=TempleResponse.model_validate(temple), message="Temple updated successfully"
    )


@router.delete(
    "/{temple_id}",
    response_model=ResponseModel[None],
    summary="Delete a temple",
    description="Permanently delete a temple. Restricted to the temple owner or an admin.",
)
def delete_temple(
    temple_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    """Delete a temple by id."""
    service = TempleService(db)
    service.delete_temple(temple_id, current_user)
    return success_response(data=None, message="Temple deleted successfully")
