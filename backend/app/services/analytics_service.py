import pandas as pd

df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")

def analytics():

    monthly = (
        df.groupby("month")["crowd"]
        .mean()
        .round()
        .astype(int)
        .to_dict()
    )

    weather = (
        df.groupby("weather")["crowd"]
        .mean()
        .round()
        .astype(int)
        .to_dict()
    )

    temple = (
        df.groupby("temple_name")["crowd"]
        .mean()
        .round()
        .astype(int)
        .to_dict()
    )

    return {
        "monthly": monthly,
        "weather": weather,
        "temples": temple
    }