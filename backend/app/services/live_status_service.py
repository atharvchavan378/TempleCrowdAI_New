from datetime import date

from app.ai.predict import predict_crowd


def get_live_status():

    today = date.today()

    result = predict_crowd(
        temple_id=1,
        temple_name="Shree Siddhivinayak Temple",
        city="Mumbai",
        state="Maharashtra",
        month=today.month,
        day=today.strftime("%A"),
        is_weekend=1 if today.weekday() >= 5 else 0,
        festival="None",
        weather="Sunny",
        vip_visit=0,
    )

    crowd = result["predicted_crowd"]

    if crowd < 10000:
        status = "Not Busy"
        best = "Any Time"
    elif crowd < 25000:
        status = "Moderately Busy"
        best = "4 PM - 6 PM"
    else:
        status = "Very Busy"
        best = "After 7 PM"

    return {
        "temple": "Shree Siddhivinayak Temple",
        "date": str(today),
        "status": status,
        "crowd": crowd,
        "parking": result["parking_percent"],
        "queue_time": result["queue_time"],
        "best_time_to_visit": best,
        "next_peak_time": "6:30 PM",
        "recommendation": f"Expected crowd is {status.lower()} today."
    }