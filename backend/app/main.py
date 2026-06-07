from __future__ import annotations

from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware

from .schemas import MetricsResponse, PredictRequest, PredictResponse
from .services.model import LoadedArtifacts, load_artifacts, predict_with_confidence
from .services.outputs import list_pngs, read_json_or_raise
from .services.sentiment import vader_label

PROJECT_ROOT = Path(__file__).resolve().parents[2]
OUTPUTS_DIR = PROJECT_ROOT / "outputs"

app = FastAPI(title="Cyberbullying Research API", version="1.0")

artifacts: LoadedArtifacts | None = None

# Frontend dev server compatibility
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def _startup() -> None:
    global artifacts
    artifacts = load_artifacts(PROJECT_ROOT)


@app.get("/api/health")
def health():
    return {"ok": True}


@app.post("/api/predict", response_model=PredictResponse)
def predict(req: PredictRequest):
    if artifacts is None:
        raise HTTPException(status_code=503, detail="Model artifacts not loaded.")

    # Notebook-first constraint:
    # - The notebook owns preprocessing.
    # - For production, export a single sklearn Pipeline in the notebook.
    # Here we keep backend minimal and rely on the notebook's fitted vectorizer.
    pred, conf = predict_with_confidence(artifacts, req.text)

    return PredictResponse(
        cyberbullying=bool(pred == 1),
        confidence=conf,
        sentiment=vader_label(req.text),
    )


@app.get("/api/charts")
def charts():
    return {"charts": list_pngs(OUTPUTS_DIR)}


@app.get("/api/charts/{name}")
def chart_file(name: str):
    path = OUTPUTS_DIR / name
    if not path.exists():
        raise HTTPException(status_code=404, detail="Chart not found.")
    return FileResponse(path)


@app.get("/api/metrics", response_model=MetricsResponse)
def metrics():
    path = OUTPUTS_DIR / "metrics.json"
    try:
        payload = read_json_or_raise(path)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="metrics.json not found. Export it from the notebook.")
    return payload


@app.get("/api/dataset/stats")
def dataset_stats():
    path = OUTPUTS_DIR / "dataset_stats.json"
    try:
        return read_json_or_raise(path)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="dataset_stats.json not found. Export it from the notebook.")

