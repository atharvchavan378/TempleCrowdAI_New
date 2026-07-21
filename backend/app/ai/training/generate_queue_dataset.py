import random
import pandas as pd
from datetime import datetime, timedelta

rows=[]

start=datetime(2024,1,1)

for i in range(12000):

    temple_id=random.randint(1,5)

    d=start+timedelta(days=random.randint(0,730))

    weekday=d.weekday()

    weekend=1 if weekday>=5 else 0

    festival=random.choice([
        "None",
        "Ganesh",
        "Diwali",
        "Navratri",
        "Mahashivratri"
    ])

    hour=random.randint(5,22)

    crowd=random.randint(1000,25000)

    gates=random.choice([2,4,6,8])

    darshan_speed=random.randint(20,60)

    waiting=int(
        crowd/
        (gates*darshan_speed)
        +
        random.randint(-5,10)
    )

    waiting=max(waiting,1)

    rows.append({
        "temple_id":temple_id,
        "day":d.day,
        "month":d.month,
        "weekday":weekday,
        "weekend":weekend,
        "festival":festival,
        "hour":hour,
        "crowd":crowd,
        "gates":gates,
        "darshan_speed":darshan_speed,
        "waiting_time":waiting
    })

df=pd.DataFrame(rows)

df.to_csv(
    "app/ai/datasets/queue_dataset.csv",
    index=False
)

print("Queue Dataset Created Successfully")