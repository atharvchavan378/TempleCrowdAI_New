import pandas as pd

df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")


def dashboard_stats():

    highest = df.loc[df["crowd"].idxmax()]

    return {
        "summary": {
            "total_temples": int(df["temple_id"].nunique()),
            "total_records": int(len(df)),
            "average_crowd": int(df["crowd"].mean()),
            "highest_crowd": int(df["crowd"].max()),
            "highest_crowd_temple": highest["temple_name"],
            "average_queue_time": int(df["queue_time"].mean()),
            "average_parking": int(df["parking_percent"].mean()),
            "festival_days": int((df["festival"] != "None").sum()),
        },

        "crowd_trend": (
            df.groupby("date")["crowd"]
            .mean()
            .reset_index()
            .tail(7)
            .to_dict(orient="records")
        ),

        "parking_trend": (
            df.groupby("date")["parking_percent"]
            .mean()
            .reset_index()
            .tail(7)
            .to_dict(orient="records")
        ),

        "queue_trend": (
            df.groupby("date")["queue_time"]
            .mean()
            .reset_index()
            .tail(7)
            .to_dict(orient="records")
        ),

        "top_temples": (
            df.groupby("temple_name")["crowd"]
            .mean()
            .sort_values(ascending=False)
            .head(5)
            .reset_index()
            .to_dict(orient="records")
        )
    }