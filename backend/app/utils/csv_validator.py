import pandas as pd

REQUIRED_COLUMNS = [
    "temple_id",
    "date",
    "visitors",
    "cars",
    "bikes",
    "buses",
    "queue_time",
    "parking_used",
    "parking_capacity",
    "prasad_packets",
    "weather",
    "temperature",
    "rainfall",
    "festival",
    "special_event",
    "holiday",
]


def validate_csv(df: pd.DataFrame):

    missing = []

    for column in REQUIRED_COLUMNS:
        if column not in df.columns:
            missing.append(column)

    if missing:
        raise ValueError(
            "Missing columns: " + ", ".join(missing)
        )

    return True