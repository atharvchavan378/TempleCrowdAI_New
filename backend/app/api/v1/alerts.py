from fastapi import APIRouter

from app.services.alert_service import generate_alert

router = APIRouter(
    prefix="/alerts",
    tags=["AI Alerts"]
)


@router.get("/")
def get_alerts():
    return generate_alert()