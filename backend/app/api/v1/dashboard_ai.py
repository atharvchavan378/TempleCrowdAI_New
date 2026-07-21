from fastapi import APIRouter
from app.services.dashboard_ai_service import dashboard_stats

router = APIRouter(
    prefix="/dashboard-ai",
    tags=["AI Dashboard"]
)

@router.get("/")
def dashboard():
    return dashboard_stats()