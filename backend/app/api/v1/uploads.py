"""
Image upload API routes for temple primary and gallery images.
"""

from typing import List

from fastapi import APIRouter, Depends, File, UploadFile, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.database.session import get_db
from app.models.user import User
from app.schemas.common import ResponseModel
from app.schemas.temple import TempleResponse
from app.services.upload_service import UploadService
from app.utils.response import success_response

router = APIRouter(prefix="/uploads", tags=["Uploads"])


@router.post(
    "/temples/{temple_id}/image",
    response_model=ResponseModel[TempleResponse],
    status_code=status.HTTP_201_CREATED,
    summary="Upload single temple image",
    description="Upload a single image and set it as the temple's primary display image. "
    "Stored with a UUID filename under app/uploads/temples/.",
)
async def upload_single_image(
    temple_id: int,
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    """Upload and set a temple's primary image."""
    service = UploadService(db)
    temple = await service.upload_single(temple_id, file, current_user)
    return success_response(
        data=TempleResponse.model_validate(temple), message="Image uploaded successfully"
    )


@router.post(
    "/temples/{temple_id}/gallery",
    response_model=ResponseModel[TempleResponse],
    status_code=status.HTTP_201_CREATED,
    summary="Upload multiple gallery images",
    description="Upload multiple images and attach them to the temple's image gallery. "
    "Each file is stored with a UUID filename under app/uploads/temples/.",
)
async def upload_gallery_images(
    temple_id: int,
    files: List[UploadFile] = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    """Upload and attach multiple gallery images to a temple."""
    service = UploadService(db)
    temple = await service.upload_multiple(temple_id, files, current_user)
    return success_response(
        data=TempleResponse.model_validate(temple), message="Images uploaded successfully"
    )
