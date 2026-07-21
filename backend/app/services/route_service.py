from app.services.daily_forecast_service import forecast


def best_route():

    data = forecast()[0]

    crowd = data["predicted_crowd"]

    if crowd > 50000:
        gate = "East Gate"
        parking = "Parking B"

    elif crowd > 20000:
        gate = "North Gate"
        parking = "Parking A"

    else:
        gate = "Main Gate"
        parking = "Main Parking"

    return {
        "recommended_gate": gate,
        "recommended_parking": parking,
        "reason": "Selected using today's AI crowd prediction."
    }