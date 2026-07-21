from sqlalchemy.orm import Session
from app.models.temple_daily_data import TempleDailyData
from datetime import date
import os
import joblib
import pandas as pd

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "models",
    "queue_model.pkl",
)

model = joblib.load(MODEL_PATH)

FESTIVALS = {
    (1, 1),
    (8, 15),
    (10, 2),
    (11, 4),
    (12, 25),
}


def predict_queue(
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

    else:

        crowd = 5000

    gates = 4
    darshan_speed = 40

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
                "gates": gates,
                "darshan_speed": darshan_speed,
            }
        ]
    )

    waiting = int(model.predict(sample)[0])

    if waiting < 15:
        level = "Low"
    elif waiting < 45:
        level = "Moderate"
    elif waiting < 90:
        level = "High"
    else:
        level = "Very High"

    recommendation = "Visit Now"

    if level == "Moderate":
        recommendation = "Short Wait"

    elif level == "High":
        recommendation = "Expect Delay"

    elif level == "Very High":
        recommendation = "Avoid Peak Hours"

    return {
        "temple_id": temple_id,
        "target_date": target_date,
        "target_hour": target_hour,
        "estimated_waiting_time": waiting,
        "queue_level": level,
        "recommendation": recommendation,
    }