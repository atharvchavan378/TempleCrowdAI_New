import random
import pandas as pd

rows = []

for _ in range(12000):

    crowd = random.randint(500, 25000)

    festival = random.choice([0, 1])

    weekend = random.choice([0, 1])

    if festival:
        demand = crowd * random.uniform(0.95, 1.20)
    elif weekend:
        demand = crowd * random.uniform(0.75, 0.95)
    else:
        demand = crowd * random.uniform(0.55, 0.80)

    rows.append({
        "crowd": crowd,
        "festival": festival,
        "weekend": weekend,
        "prasad_packets": int(demand)
    })

df = pd.DataFrame(rows)

df.to_csv(
    "app/ai/datasets/prasad_dataset.csv",
    index=False
)

print("\nPrasad Dataset Created Successfully")