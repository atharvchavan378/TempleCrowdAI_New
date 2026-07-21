import pandas as pd

df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")

def weather_analysis():

    weather = (
        df.groupby("weather")["crowd"]
        .mean()
        .round()
        .astype(int)
    )

    return {
        "weather_effect": weather.to_dict()
    }