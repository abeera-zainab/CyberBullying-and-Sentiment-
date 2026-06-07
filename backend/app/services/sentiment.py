from __future__ import annotations

from typing import Literal

import nltk
from nltk.sentiment import SentimentIntensityAnalyzer

_SIA: SentimentIntensityAnalyzer | None = None


def _get_sia() -> SentimentIntensityAnalyzer:
    global _SIA
    if _SIA is None:
        nltk.download("vader_lexicon", quiet=True)
        _SIA = SentimentIntensityAnalyzer()
    return _SIA


def vader_label(text: str) -> Literal["Positive", "Neutral", "Negative"]:
    sia = _get_sia()
    compound = sia.polarity_scores(text or "")["compound"]
    if compound >= 0.05:
        return "Positive"
    if compound <= -0.05:
        return "Negative"
    return "Neutral"

