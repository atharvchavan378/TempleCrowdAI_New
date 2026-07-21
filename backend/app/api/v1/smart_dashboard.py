from fastapi import APIRouter
from app.services.smart_dashboard_service import smart_dashboard

router = APIRouter(
    prefix="/smart-dashboard",
    tags=["AI Smart Dashboard"]
)

@router.get("/")
def dashboard():
    return smart_dashboard()