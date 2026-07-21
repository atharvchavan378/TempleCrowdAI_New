from fastapi import APIRouter
from app.services.admin_ai_service import admin_decision

router = APIRouter(
    prefix="/admin-ai",
    tags=["AI Admin Decision"]
)


@router.get("/")
def get_admin_decision():
    return admin_decision()