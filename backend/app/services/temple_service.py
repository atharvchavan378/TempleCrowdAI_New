"""
Temple service layer: registration, update, deletion, listing, search,
and filtering business logic.
"""

from typing import List, Optional, Tuple

from sqlalchemy import or_
from sqlalchemy.orm import Session, joinedload

from app.models.enums import TempleStatus, TempleType, UserRole
from app.models.temple import Temple, TempleImage
from app.models.user import User
from app.schemas.temple import TempleCreateRequest, TempleUpdateRequest
from app.utils.exceptions import ForbiddenException, NotFoundException


class TempleService:
    """Encapsulates business logic for temple management."""

    def __init__(self, db: Session):
        self.db = db

    def create_temple(self, payload: TempleCreateRequest, owner: User) -> Temple:
        """Register a new temple owned by the given user."""
        temple = Temple(**payload.model_dump(), owner_id=owner.id, status=TempleStatus.PENDING)
        self.db.add(temple)
        self.db.commit()
        self.db.refresh(temple)
        return temple

    def get_temple_by_id(self, temple_id: int) -> Temple:
        """Fetch a single temple with its gallery images, or raise 404."""
        temple = (
            self.db.query(Temple)
            .options(joinedload(Temple.gallery_images))
            .filter(Temple.id == temple_id)
            .first()
        )
        if temple is None:
            raise NotFoundException("Temple not found")
        return temple

    def _ensure_can_modify(self, temple: Temple, user: User) -> None:
        """Ensure the given user is allowed to modify the given temple."""
        if user.role != UserRole.ADMIN and temple.owner_id != user.id:
            raise ForbiddenException("You do not have permission to modify this temple")

    def update_temple(
        self, temple_id: int, payload: TempleUpdateRequest, user: User
    ) -> Temple:
        """Update an existing temple's fields, restricted to owner/admin."""
        temple = self.get_temple_by_id(temple_id)
        self._ensure_can_modify(temple, user)

        update_data = payload.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(temple, field, value)

        self.db.commit()
        self.db.refresh(temple)
        return temple

    def delete_temple(self, temple_id: int, user: User) -> None:
        """Delete a temple, restricted to owner/admin."""
        temple = self.get_temple_by_id(temple_id)
        self._ensure_can_modify(temple, user)
        self.db.delete(temple)
        self.db.commit()

    def list_temples(
        self, page: int, page_size: int, status_filter: Optional[TempleStatus] = None
    ) -> Tuple[List[Temple], int]:
        """Return a paginated list of temples, optionally filtered by status."""
        query = self.db.query(Temple)
        if status_filter is not None:
            query = query.filter(Temple.status == status_filter)
        query = query.order_by(Temple.created_at.desc())
        total = query.count()
        temples = query.offset((page - 1) * page_size).limit(page_size).all()
        return temples, total

    def search_and_filter_temples(
        self,
        page: int,
        page_size: int,
        keyword: Optional[str] = None,
        temple_type: Optional[TempleType] = None,
        state: Optional[str] = None,
        city: Optional[str] = None,
        status_filter: Optional[TempleStatus] = None,
        parking: Optional[bool] = None,
        wheelchair: Optional[bool] = None,
    ) -> Tuple[List[Temple], int]:
        """Search and filter temples by keyword and structured facets."""
        query = self.db.query(Temple)

        if keyword:
            like_pattern = f"%{keyword}%"
            query = query.filter(
                or_(
                    Temple.temple_name.ilike(like_pattern),
                    Temple.city.ilike(like_pattern),
                    Temple.state.ilike(like_pattern),
                    Temple.description.ilike(like_pattern),
                )
            )
        if temple_type is not None:
            query = query.filter(Temple.temple_type == temple_type)
        if state:
            query = query.filter(Temple.state.ilike(state))
        if city:
            query = query.filter(Temple.city.ilike(city))
        if status_filter is not None:
            query = query.filter(Temple.status == status_filter)
        if parking is not None:
            query = query.filter(Temple.parking == parking)
        if wheelchair is not None:
            query = query.filter(Temple.wheelchair == wheelchair)

        query = query.order_by(Temple.created_at.desc())
        total = query.count()
        temples = query.offset((page - 1) * page_size).limit(page_size).all()
        return temples, total

    def add_gallery_images(self, temple_id: int, image_urls: List[str], user: User) -> Temple:
        """Attach one or more gallery image URLs to a temple."""
        temple = self.get_temple_by_id(temple_id)
        self._ensure_can_modify(temple, user)
        for url in image_urls:
            self.db.add(TempleImage(temple_id=temple.id, image_url=url))
        self.db.commit()
        self.db.refresh(temple)
        return temple

    def set_primary_image(self, temple_id: int, image_url: str, user: User) -> Temple:
        """Set the primary display image for a temple."""
        temple = self.get_temple_by_id(temple_id)
        self._ensure_can_modify(temple, user)
        temple.temple_image = image_url
        self.db.commit()
        self.db.refresh(temple)
        return temple
