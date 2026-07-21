"""
Chatbot module (dummy rule-based implementation).

Replace `generate_reply` with a real LLM call while keeping the same
function signature and return shape.
"""

from typing import Optional

_KEYWORD_RESPONSES = {
    "timing": "Most temples open early morning around 5:00 AM and close by 9:00 PM. "
    "Please check the specific temple's opening and closing times on its profile page.",
    "parking": "You can check real-time parking predictions for a temple using the "
    "parking prediction feature on the temple's page.",
    "aarti": "Aarti timings vary by temple. Please check the morning and evening aarti "
    "times listed on the specific temple's profile.",
    "crowd": "You can check predicted crowd levels for any date using the crowd "
    "prediction feature before planning your visit.",
    "prasad": "Many temples offer a prasad counter. Please check the facilities "
    "section of the temple profile to confirm availability.",
    "location": "You can find the exact address, pincode, and map coordinates on the "
    "temple's profile page.",
}

_DEFAULT_REPLY = (
    "Thank you for your question. I can help with temple timings, parking, aarti "
    "schedules, crowd predictions, and facilities. Could you please rephrase your "
    "question or specify which temple you are asking about?"
)


def generate_reply(message: str, temple_id: Optional[int] = None) -> str:
    """
    Generate a rule-based chatbot reply by matching keywords in the
    user's message.
    """
    lowered = message.lower()
    for keyword, response in _KEYWORD_RESPONSES.items():
        if keyword in lowered:
            return response
    return _DEFAULT_REPLY
