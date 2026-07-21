import joblib
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

# Load dataset
df = pd.read_csv("app/ai/datasets/prasad_dataset.csv")

X = df[["crowd", "festival", "weekend"]]
y = df["prasad_packets"]

preprocessor = ColumnTransformer(
    transformers=[
        (
            "festival",
            OneHotEncoder(handle_unknown="ignore"),
            ["festival", "weekend"],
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
                n_estimators=300,
                random_state=42,
                n_jobs=-1,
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
print("PRASAD MODEL TRAINED")
print("==============================")
print(f"R2 : {r2_score(y_test, pred):.4f}")
print(f"MAE: {mean_absolute_error(y_test, pred):.2f}")

joblib.dump(model, "app/ai/models/prasad_model.pkl")

print("\nSaved : app/ai/models/prasad_model.pkl")