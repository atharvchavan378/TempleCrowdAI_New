from app.services.daily_forecast_service import forecast
def generate_alert():
    forecast_data = forecast()

    today = forecast_data[0]

    alerts = []

    if today["predicted_crowd"] > 30000:
        alerts.append("🔴 High crowd expected today.")

    elif today["predicted_crowd"] > 15000:
        alerts.append("🟠 Moderate crowd expected today.")

    else:
        alerts.append("🟢 Low crowd expected today.")

    if today["parking_percent"] > 90:
        alerts.append("🚗 Parking almost full.")

    elif today["parking_percent"] > 70:
        alerts.append("🚗 Parking filling quickly.")

    if today["queue_time"] > 60:
        alerts.append("⏳ Long waiting time expected.")

    elif today["queue_time"] > 30:
        alerts.append("⏳ Moderate waiting time expected.")

    return {
        "date": today["date"],
        "alerts": alerts
    }