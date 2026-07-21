from app.services.daily_forecast_service import forecast
import pandas as pd

df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")


def recommend():

    today = forecast()[0]

    temple = df["temple_name"].unique()

    result = []

    for t in temple:

        avg = df[df["temple_name"] == t]["crowd"].mean()

        if avg < today["predicted_crowd"]:

            rec = "Best Time To Visit"

        elif avg < today["predicted_crowd"] * 1.5:

            rec = "Moderate Crowd"

        else:

            rec = "Avoid Peak Hours"

        result.append({
            "temple": t,
            "predicted_crowd": today["predicted_crowd"],
            "parking": today["parking_percent"],
            "queue": today["queue_time"],
            "recommendation": rec
        })

    return result