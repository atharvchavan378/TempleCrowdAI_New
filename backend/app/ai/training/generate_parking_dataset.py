import pandas as pd
import random
from datetime import datetime, timedelta

rows = []

temples = [
    (1, "Shirdi"),
    (2, "Siddhivinayak"),
    (3, "Mahakaleshwar"),
    (4, "Kedarnath"),
    (5, "Tirupati"),
]

start = datetime(2024, 1, 1)

for i in range(10000):

    temple_id, temple_name = random.choice(temples)

    d = start + timedelta(days=random.randint(0, 730))

    weekday = d.weekday()

    weekend = 1 if weekday >= 5 else 0

    festival = random.choice(
        [
            "None",
            "Diwali",
            "Ganesh",
            "Navratri",
            "Mahashivratri",
        ]
    )

    hour = random.randint(5,22)

    crowd = random.randint(1000,25000)

    parking_capacity = random.choice([200,300,500,700,1000])

    occupied = min(
        parking_capacity,
        int(crowd/25)+random.randint(-20,20)
    )

    available = parking_capacity-occupied

    rows.append({
        "temple_id":temple_id,
        "temple_name":temple_name,
        "day":d.day,
        "month":d.month,
        "weekday":weekday,
        "weekend":weekend,
        "festival":festival,
        "hour":hour,
        "crowd":crowd,
        "parking_capacity":parking_capacity,
        "occupied":occupied,
        "available":available
    })

df=pd.DataFrame(rows)

df.to_csv(
    "app/ai/datasets/parking_dataset.csv",
    index=False
)

print("\nParking Dataset Created Successfully")