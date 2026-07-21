from datetime import datetime, timedelta
from app.ai.predict import predict_crowd


def get_next_7_days():

    temple = {
        "temple_id": 1,
        "temple_name": "Shree Siddhivinayak Temple",
        "city": "Mumbai",
        "state": "Maharashtra",
    }

    forecast = []

    for i in range(7):

        day = datetime.now() + timedelta(days=i)

        weekday = day.strftime("%A")

        weekend = 1 if weekday in ["Saturday", "Sunday"] else 0

        result = predict_crowd(
    temple_id=temple["temple_id"],
    temple_name=temple["temple_name"],
    month=day.month,
    day=day.day,
    weekday=day.weekday(),
    weekend=weekend,
    festival="None",
    weather="Sunny",
    previous_crowd=12000,
)

        forecast.append(
            {
                "date": day.strftime("%Y-%m-%d"),
                "predicted_crowd": result["predicted_crowd"],
                "parking_percent": result["parking_percent"],
                "queue_time": result["queue_time"],
                "risk": result["risk"],
            }
        )

    return forecast