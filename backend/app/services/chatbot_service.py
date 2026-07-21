from app.services.daily_forecast_service import forecast
from app.services.route_service import best_route


def chatbot(message: str):

    msg = message.lower()

    today = forecast()[0]
    route = best_route()

    if "crowd" in msg:
        return {
            "reply": f"Today's expected crowd is {today['predicted_crowd']} devotees."
        }

    elif "parking" in msg:
        return {
            "reply": f"Parking occupancy is expected to be {today['parking_percent']}%."
        }

    elif "queue" in msg:
        return {
            "reply": f"Expected queue waiting time is {today['queue_time']} minutes."
        }

    elif "gate" in msg:
        return {
            "reply": f"Please use {route['recommended_gate']}."
        }

    elif "best time" in msg:
        return {
            "reply": "Best time to visit is between 4 PM and 6 PM."
        }

    else:
        return {
            "reply": "Ask me about crowd, parking, queue, gate or best time."
        }