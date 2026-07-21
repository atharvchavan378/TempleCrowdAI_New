import pandas as pd

df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")


def analytics_dashboard(temple_id: int):

    temple = df[df["temple_id"] == temple_id]

    if temple.empty:
        return {"error": "Temple not found"}

    latest = temple.iloc[-1]

    monthly = (
        temple.groupby("month")["crowd"]
        .mean()
        .round()
        .astype(int)
        .to_dict()
    )

    weekly = (
        temple.groupby("day")["crowd"]
        .mean()
        .round()
        .astype(int)
        .to_dict()
    )

    peak_day = (
        temple.groupby("day")["crowd"]
        .mean()
        .idxmax()
    )

    return {

        "temple_id": temple_id,

        "temple_name": latest["temple_name"],

        "city": latest["city"],

        "today_prediction": int(latest["crowd"]),

        "average_crowd": int(temple["crowd"].mean()),

        "maximum_crowd": int(temple["crowd"].max()),

        "minimum_crowd": int(temple["crowd"].min()),

        "average_parking": int(temple["parking_percent"].mean()),

        "average_queue": int(temple["queue_time"].mean()),

        "peak_day": peak_day,

        "monthly_trend": monthly,

        "weekly_trend": weekly,

        "ai_recommendation": (
            "Increase volunteers during weekends."
            if temple["crowd"].mean() > 20000
            else "Current management is sufficient."
        )
    }