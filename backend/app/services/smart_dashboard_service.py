import pandas as pd

df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")
df = df.fillna("Unknown")

def smart_dashboard():

    latest = df.iloc[-1]

    average = df["crowd"].mean()

    if pd.isna(average):
        average = 0

    return {
        "temple": str(latest["temple_name"]),
        "city": str(latest["city"]),
        "today_crowd": int(latest["crowd"]),
        "parking_usage": int(latest["parking_percent"]),
        "queue_time": int(latest["queue_time"]),
        "weather": str(latest["weather"]),
        "festival": str(latest["festival"]),
        "vip_visit": bool(latest["vip_visit"]),

        "risk": (
            "High"
            if latest["crowd"] > 50000
            else "Medium"
            if latest["crowd"] > 20000
            else "Low"
        ),

        "summary": {
            "total_temples": int(df["temple_id"].nunique()),
            "total_records": int(len(df)),
            "average_crowd": int(average)
        }
    }