from fastapi import APIRouter
from pydantic import BaseModel

from app.services.chatbot_service import chatbot

router = APIRouter(
    prefix="/chatbot",
    tags=["AI Chatbot"]
)


class ChatRequest(BaseModel):
    message: str


@router.post("/")
def ask_bot(request: ChatRequest):
    return chatbot(request.message)