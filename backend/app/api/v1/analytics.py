from fastapi import APIRouter
import pandas as pd

router = APIRouter(
    prefix="/analytics",
    tags=["AI Analytics"]
)


@router.get("/summary")
def analytics_summary():

    df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")

    return {
        "total_records": len(df),
        "average_crowd": int(df["crowd"].mean()),
        "highest_crowd": int(df["crowd"].max()),
        "lowest_crowd": int(df["crowd"].min()),
        "average_queue_time": int(df["queue_time"].mean()),
        "average_parking": int(df["parking_percent"].mean()),
    }
@router.get("/monthly-trend")
def monthly_trend():

    df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")

    monthly = (
        df.groupby("month")["crowd"]
        .mean()
        .round()
        .astype(int)
        .to_dict()
    )

    return monthly
@router.get("/festival-analysis")
def festival_analysis():

    df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")

    festival_df = (
        df.groupby("festival")["crowd"]
        .mean()
        .round()
        .astype(int)
        .sort_values(ascending=False)
    )

    return festival_df.to_dict()
@router.get("/risk-analysis")
def risk_analysis():

    df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")

    def risk(c):
        if c < 10000:
            return "Low"
        elif c < 30000:
            return "Medium"
        return "High"

    df["risk"] = df["crowd"].apply(risk)

    return df["risk"].value_counts().to_dict()
from fastapi import APIRouter
from app.services.analytics_service import analytics

router = APIRouter(
    prefix="/analytics",
    tags=["AI Analytics"]
)

@router.get("/")
def get_analytics():
    return analytics()