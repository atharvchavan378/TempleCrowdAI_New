"""
Dashboard API routes providing aggregate system statistics.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_temple_owner
from app.database.session import get_db
from app.models.user import User
from app.schemas.common import ResponseModel
from app.services.dashboard_service import DashboardService
from app.utils.response import success_response

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get(
    "/summary",
    response_model=ResponseModel[dict],
    summary="Get dashboard summary",
    description="Return aggregate statistics: total temples, verified temples, "
    "pending temples, visitor counts, and AI-based predictions.",
)
def get_dashboard_summary(
    current_user: User = Depends(require_temple_owner),
    db: Session = Depends(get_db),
) -> dict:
    """Return dashboard summary statistics."""
    service = DashboardService(db)
    summary = service.get_summary()
    return success_response(data=summary)
