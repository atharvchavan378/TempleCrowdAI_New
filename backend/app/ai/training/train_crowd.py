import pandas as pd
import joblib

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder
from sklearn.metrics import mean_absolute_error, r2_score

# Load dataset
df = pd.read_csv("app/ai/datasets/crowd_dataset.csv")

# Features
X = df[
    [
        "temple_id",
        "day",
        "month",
        "weekday",
        "weekend",
        "festival",
        "weather",
        "previous_crowd",
    ]
]

# Target
y = df["crowd"]

# Categorical columns
categorical = ["festival", "weather"]

# Numerical columns
numerical = [
    "temple_id",
    "day",
    "month",
    "weekday",
    "weekend",
    "previous_crowd",
]

# Preprocessing
preprocessor = ColumnTransformer(
    transformers=[
        ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),
        ("num", "passthrough", numerical),
    ]
)

model = RandomForestRegressor(
    n_estimators=50,
    max_depth=15,
    random_state=42,
    n_jobs=-1

)

# Pipeline
pipeline = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        ("model", model),
    ]
)

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
)

# Train
pipeline.fit(X_train, y_train)

# Predict
predictions = pipeline.predict(X_test)

# Accuracy
mae = mean_absolute_error(y_test, predictions)
score = r2_score(y_test, predictions)

print("\n==============================")
print("MODEL TRAINED SUCCESSFULLY")
print("==============================")
print("R2 Score :", round(score,4))
print("MAE      :", round(mae,2))

# Save Model
joblib.dump(
    pipeline,
    "app/ai/models/crowd_model.pkl"
)

print("\nSaved : app/ai/models/crowd_model.pkl")