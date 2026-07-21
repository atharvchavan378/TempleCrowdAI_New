from fastapi import APIRouter

from app.services.live_status_service import get_live_status

router = APIRouter(
    prefix="/live-status",
    tags=["AI Live Status"],
)


@router.get("/")
def live_status():
    return get_live_status()