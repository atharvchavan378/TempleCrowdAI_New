from fastapi import APIRouter

from app.services.analytics_dashboard_service import analytics_dashboard

router = APIRouter(
    prefix="/analytics-dashboard",
    tags=["AI Analytics Dashboard"],
)


@router.get("/{temple_id}")
def dashboard(temple_id: int):
    return analytics_dashboard(temple_id)