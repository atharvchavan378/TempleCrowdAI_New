import joblib
import pandas as pd

# Load trained model
model = joblib.load("app/ai/models/crowd_model.pkl")


def predict_crowd(
    temple_id,
    temple_name=None,
    month=1,
    day=1,
    weekday=0,
    weekend=0,
    festival="None",
    weather="Sunny",
    previous_crowd=10000,
):

    data = pd.DataFrame(
        [
            {
                "temple_id": temple_id,
                "day": day,
                "month": month,
                "weekday": weekday,
                "weekend": weekend,
                "festival": festival,
                "weather": weather,
                "previous_crowd": previous_crowd,
            }
        ]
    )

    crowd = int(model.predict(data)[0])

    if crowd < 10000:
        risk = "Low"
    elif crowd < 30000:
        risk = "Medium"
    else:
        risk = "High"

    queue_time = max(5, int(crowd / 450))
    parking = min(100, int(crowd / 1000))

    return {
        "predicted_crowd": crowd,
        "queue_time": queue_time,
        "parking_percent": parking,
        "risk": risk,
    }


if __name__ == "__main__":

    result = predict_crowd(
        temple_id=1,
        month=7,
        day=16,
        weekday=3,
        weekend=0,
        festival="None",
        weather="Sunny",
        previous_crowd=12000,
    )

    print(result)