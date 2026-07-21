from fastapi import APIRouter
from app.services.weather_ai_service import weather_analysis

router = APIRouter(
    prefix="/weather-ai",
    tags=["AI Weather"]
)

@router.get("/")
def weather():
    return weather_analysis()