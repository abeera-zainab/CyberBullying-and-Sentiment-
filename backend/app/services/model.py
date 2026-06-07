from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Any

import joblib
import numpy as np


@dataclass(frozen=True)
class LoadedArtifacts:
    model: Any
    vectorizer: Any


def load_artifacts(project_root: Path) -> LoadedArtifacts:
    saved_models = project_root / "saved_models"
    model_path = saved_models / "cyberbullying_model.pkl"
    vectorizer_path = saved_models / "tfidf_vectorizer.pkl"

    if not model_path.exists() or not vectorizer_path.exists():
        raise FileNotFoundError(
            "Missing notebook-exported artifacts. Run the notebook to generate:\n"
            f"- {model_path}\n"
            f"- {vectorizer_path}\n"
        )

    model = joblib.load(model_path)
    vectorizer = joblib.load(vectorizer_path)
    return LoadedArtifacts(model=model, vectorizer=vectorizer)


def predict_with_confidence(artifacts: LoadedArtifacts, text: str) -> tuple[int, float]:
    x = artifacts.vectorizer.transform([text])
    pred = int(artifacts.model.predict(x)[0])

    conf = 0.0
    if hasattr(artifacts.model, "predict_proba"):
        proba = artifacts.model.predict_proba(x)[0]
        conf = float(np.max(proba) * 100.0)
    return pred, conf

