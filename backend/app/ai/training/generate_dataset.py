import pandas as pd
import random
from datetime import datetime, timedelta

rows = []

temples = [
    "Siddhivinayak",
    "Shirdi",
    "Tirupati",
    "Mahakaleshwar",
    "Kashi Vishwanath",
    "Jagannath",
    "Somnath",
    "Trimbakeshwar"
]

festival_days = [
    "None",
    "Guru Purnima",
    "Diwali",
    "Ganesh Chaturthi",
    "Mahashivratri"
]

weather_list = [
    "Sunny",
    "Cloudy",
    "Rainy"
]

start_date = datetime(2026, 1, 1)

for i in range(30000):

    date = start_date + timedelta(days=random.randint(0, 730))

    temple_id = random.randint(1, len(temples))

    temple_name = temples[temple_id - 1]

    weekday = date.weekday()

    weekend = 1 if weekday >= 5 else 0

    festival = random.choice(festival_days)

    weather = random.choice(weather_list)

    previous_crowd = random.randint(1000, 8000)

    crowd = previous_crowd

    if weekend:
        crowd += random.randint(1000, 4000)

    if festival != "None":
        crowd += random.randint(5000, 15000)

    if weather == "Rainy":
        crowd -= random.randint(500, 1500)

    crowd = max(500, crowd)

    parking = min(100, int(crowd / 200))

    queue_time = int(crowd / 150)

    rows.append({
        "temple_id": temple_id,
        "temple_name": temple_name,
        "day": date.day,
        "month": date.month,
        "weekday": weekday,
        "weekend": weekend,
        "festival": festival,
        "weather": weather,
        "previous_crowd": previous_crowd,
        "crowd": crowd,
        "parking_percent": parking,
        "queue_time": queue_time
    })

df = pd.DataFrame(rows)

df.to_csv("app/ai/datasets/crowd_dataset.csv", index=False)

print(df.head())

print("Dataset Created Successfully!")