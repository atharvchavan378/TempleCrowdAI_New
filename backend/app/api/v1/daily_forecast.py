from fastapi import APIRouter

from app.services.daily_forecast_service import forecast

router = APIRouter(
    prefix="/daily-forecast",
    tags=["Daily Forecast"],
)


@router.get("/")
def get_forecast():
    return forecast()