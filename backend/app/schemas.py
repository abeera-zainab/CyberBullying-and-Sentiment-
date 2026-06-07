from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field


class PredictRequest(BaseModel):
    text: str = Field(min_length=1, max_length=2000)


class PredictResponse(BaseModel):
    cyberbullying: bool
    confidence: float = Field(ge=0.0, le=100.0)
    sentiment: Literal["Positive", "Neutral", "Negative"]


class MetricsResponse(BaseModel):
    best_model: str
    table: list[dict]

