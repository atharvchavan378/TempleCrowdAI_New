from datetime import date
import os

import joblib
import pandas as pd

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "models",
    "prasad_model.pkl",
)

model = joblib.load(MODEL_PATH)

FESTIVALS = {
    (1, 1),
    (8, 15),
    (10, 2),
    (11, 4),
    (12, 25),
}


def predict_prasad(
    temple_id: int,
    target_date: date,
    predicted_crowd: int,
):

    weekend = 1 if target_date.weekday() >= 5 else 0

    festival = 1 if (
        target_date.month,
        target_date.day,
    ) in FESTIVALS else 0

    sample = pd.DataFrame(
        [
            {
                "crowd": predicted_crowd,
                "festival": festival,
                "weekend": weekend,
            }
        ]
    )

    packets = int(model.predict(sample)[0])

    if packets < 3000:
        level = "Low"
    elif packets < 8000:
        level = "Medium"
    elif packets < 15000:
        level = "High"
    else:
        level = "Very High"

    extra = int(packets * 0.10)

    return {
    "temple_id": temple_id,
    "target_date": target_date,
    "predicted_packets": packets,
    "extra_packets_required": extra,
    "demand_level": level,
}