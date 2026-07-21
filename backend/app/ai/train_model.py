import os
import joblib
import pandas as pd

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error

# -----------------------------
# Load Dataset
# -----------------------------
DATASET = "app/ai/datasets/crowd_dataset.csv"

df = pd.read_csv(DATASET)

# -----------------------------
# Convert text columns to numbers
# -----------------------------
columns = [
    "day",
    "festival",
    "weather",
    "city",
    "state",
    "temple_name"
]

encoders = {}

for col in columns:
    df[col] = df[col].astype("category")
    encoders[col] = dict(enumerate(df[col].cat.categories))
    df[col] = df[col].cat.codes

# -----------------------------
# Features
# -----------------------------
X = df[
    [
        "temple_id",
        "month",
        "is_weekend",
        "festival",
        "weather",
        "vip_visit",
        "day",
        "city",
        "state",
        "temple_name"
    ]
]

# Target
y = df["crowd"]

# -----------------------------
# Split Dataset
# -----------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
)

# -----------------------------
# Train Model
# -----------------------------
print("\nTraining Random Forest...\n")

model = RandomForestRegressor(
    n_estimators=200,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

# -----------------------------
# Evaluation
# -----------------------------
prediction = model.predict(X_test)

r2 = r2_score(y_test, prediction)
mae = mean_absolute_error(y_test, prediction)

print("=" * 60)
print("Training Completed")
print("=" * 60)
print(f"R2 Score : {r2:.4f}")
print(f"MAE      : {mae:.2f}")
print("=" * 60)

# -----------------------------
# Save Model
# -----------------------------
os.makedirs("app/ai/models", exist_ok=True)

joblib.dump(model, "app/ai/models/crowd_model.pkl")
joblib.dump(encoders, "app/ai/models/encoders.pkl")

print("\nModel Saved Successfully")
print("app/ai/models/crowd_model.pkl")
print("app/ai/models/encoders.pkl")