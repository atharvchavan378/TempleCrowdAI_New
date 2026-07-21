import joblib
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error

df = pd.read_csv("app/ai/datasets/queue_dataset.csv")

X = df[
    [
        "temple_id",
        "day",
        "month",
        "weekday",
        "weekend",
        "festival",
        "hour",
        "crowd",
        "gates",
        "darshan_speed",
    ]
]

y = df["waiting_time"]

categorical = ["festival"]

preprocessor = ColumnTransformer(
    transformers=[
        (
            "festival",
            OneHotEncoder(handle_unknown="ignore"),
            categorical,
        )
    ],
    remainder="passthrough",
)

model = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        (
            "model",
            RandomForestRegressor(
                n_estimators=200,
                random_state=42,
            ),
        ),
    ]
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
)

model.fit(X_train, y_train)

pred = model.predict(X_test)

print("\n==============================")
print("QUEUE MODEL TRAINED")
print("==============================")
print("R2 :", round(r2_score(y_test, pred),4))
print("MAE:", round(mean_absolute_error(y_test,pred),2))

joblib.dump(
    model,
    "app/ai/models/queue_model.pkl"
)

print("\nSaved : app/ai/models/queue_model.pkl")