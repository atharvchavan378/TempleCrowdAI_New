"""
Admin service layer: temple approval/rejection workflows and user
management operations restricted to administrators.
"""

from sqlalchemy.orm import Session

from app.models.enums import TempleStatus
from app.models.temple import Temple
from app.services.temple_service import TempleService
from app.utils.exceptions import BadRequestException


class AdminService:
    """Encapsulates administrative business logic."""

    def __init__(self, db: Session):
        self.db = db
        self.temple_service = TempleService(db)

    def approve_temple(self, temple_id: int) -> Temple:
        """Mark a pending temple as verified."""
        temple = self.temple_service.get_temple_by_id(temple_id)
        if temple.status == TempleStatus.VERIFIED:
            raise BadRequestException("Temple is already verified")
        temple.status = TempleStatus.VERIFIED
        temple.rejection_reason = None
        self.db.commit()
        self.db.refresh(temple)
        return temple

    def reject_temple(self, temple_id: int, reason: str) -> Temple:
        """Mark a temple as rejected with a stated reason."""
        temple = self.temple_service.get_temple_by_id(temple_id)
        temple.status = TempleStatus.REJECTED
        temple.rejection_reason = reason
        self.db.commit()
        self.db.refresh(temple)
        return temple
