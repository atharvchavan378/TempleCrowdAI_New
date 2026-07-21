import pandas as pd
import random
from datetime import datetime, timedelta
import os

random.seed(42)

# -----------------------------------
# Temple Information
# -----------------------------------
temples = [
    {
        "id": 1,
        "name": "Shree Siddhivinayak Temple",
        "city": "Mumbai",
        "state": "Maharashtra",
        "base": 9000
    },
    {
        "id": 2,
        "name": "Tirupati Balaji Temple",
        "city": "Tirupati",
        "state": "Andhra Pradesh",
        "base": 70000
    },
    {
        "id": 3,
        "name": "Mahakaleshwar Temple",
        "city": "Ujjain",
        "state": "Madhya Pradesh",
        "base": 18000
    }
]

# Major festivals
festivals = {
    "01-01": "New Year",
    "01-14": "Makar Sankranti",
    "02-15": "Maha Shivratri",
    "03-04": "Holi",
    "08-15": "Independence Day",
    "08-17": "Ganesh Chaturthi",
    "10-19": "Navratri",
    "10-20": "Dussehra",
    "11-08": "Diwali",
    "12-25": "Christmas"
}

start_date = datetime.today() - timedelta(days=365 * 3)
end_date = datetime.today()

rows = []

current = start_date

while current <= end_date:

    weekday = current.weekday()

    for temple in temples:

        crowd = temple["base"] + random.randint(-1500, 1500)

        # Weekend
        if weekday >= 5:
            crowd *= 1.30

        # Festival
        key = current.strftime("%m-%d")
        festival = festivals.get(key, "None")

        if festival != "None":
            crowd *= random.uniform(1.6, 2.5)

        # Weather
        weather = random.choice([
            "Sunny",
            "Cloudy",
            "Rainy"
        ])

        if weather == "Rainy":
            crowd *= 0.80

        # VIP Visit
        vip = random.choice([0,0,0,0,1])

        if vip:
            crowd *= 1.20

        crowd = int(crowd)

        parking = min(100, int((crowd / (temple["base"] * 2)) * 100))

        queue = int(crowd / 450)

        rows.append({
            "date": current.strftime("%Y-%m-%d"),
            "temple_id": temple["id"],
            "temple_name": temple["name"],
            "city": temple["city"],
            "state": temple["state"],
            "day": current.strftime("%A"),
            "month": current.month,
            "is_weekend": weekday >= 5,
            "festival": festival,
            "weather": weather,
            "vip_visit": vip,
            "crowd": crowd,
            "parking_percent": parking,
            "queue_time": queue
        })

    current += timedelta(days=1)

df = pd.DataFrame(rows)

os.makedirs("app/ai/datasets", exist_ok=True)

path = "app/ai/datasets/crowd_dataset.csv"

df.to_csv(path, index=False)

print("=" * 60)
print("Dataset Generated Successfully")
print(path)
print("Rows :", len(df))
print("=" * 60)

print(df.head())