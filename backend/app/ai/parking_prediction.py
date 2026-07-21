from sqlalchemy.orm import Session
from app.models.temple_daily_data import TempleDailyData
from datetime import date
import os
import joblib
import pandas as pd

# ---------------------------------------------
# Load Parking Model
# ---------------------------------------------

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "models",
    "parking_model.pkl",
)

model = joblib.load(MODEL_PATH)

# ---------------------------------------------
# Festival List
# ---------------------------------------------

FESTIVALS = {
    (1, 1),
    (8, 15),
    (10, 2),
    (11, 4),
    (12, 25),
}

# ---------------------------------------------
# Parking Prediction
# ---------------------------------------------


def predict_parking_availability(
    db: Session,
    temple_id: int,
    target_date: date,
    target_hour: int,
):

    weekday = target_date.weekday()

    weekend = 1 if weekday >= 5 else 0

    festival = "Festival"

    if (target_date.month, target_date.day) not in FESTIVALS:
        festival = "None"

    # ---------------------------------------------
    # Last 90 Days History
    # ---------------------------------------------

    history = (
        db.query(TempleDailyData)
        .filter(
            TempleDailyData.temple_id == temple_id
        )
        .order_by(
            TempleDailyData.date.desc()
        )
        .limit(90)
        .all()
    )

    if history:

        crowd = int(
            sum(x.visitors for x in history) / len(history)
        )

        parking_capacity = max(
            history[0].parking_capacity,
            1,
        )

    else:

        crowd = 5000
        parking_capacity = 500

    # ---------------------------------------------
    # Prepare AI Features
    # ---------------------------------------------

    sample = pd.DataFrame(
        [
            {
                "temple_id": temple_id,
                "day": target_date.day,
                "month": target_date.month,
                "weekday": weekday,
                "weekend": weekend,
                "festival": festival,
                "hour": target_hour,
                "crowd": crowd,
                "parking_capacity": parking_capacity,
            }
        ]
    )

    # ---------------------------------------------
    # AI Prediction
    # ---------------------------------------------

    predicted = int(
        model.predict(sample)[0]
    )

    available = max(
        0,
        min(predicted, parking_capacity)
    )

    percent = round(
        (available / parking_capacity) * 100,
        2,
    )

    # ---------------------------------------------
    # Recommendation
    # ---------------------------------------------

    if percent >= 60:
        recommendation = "Parking Available"

    elif percent >= 30:
        recommendation = "Parking Filling Fast"

    else:
        recommendation = "Parking Full"

    return {
        "temple_id": temple_id,
        "target_date": target_date,
        "target_hour": target_hour,
        "predicted_availability_percent": percent,
        "recommendation": recommendation,
    }