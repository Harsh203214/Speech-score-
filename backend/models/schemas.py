from pydantic import BaseModel
from typing import List


class ScoreBreakdown(BaseModel):
    voice_clarity: float
    tone_emotion: float
    pacing_fluency: float
    body_language: float
    eye_contact_score: float      # ADDED FIELD
    confidence: float             # ADDED FIELD
    overall_ted_score: float


class StrengthWeakness(BaseModel):
    strengths: List[str]
    weaknesses: List[str]
    suggestions: List[str]


class AnalysisResult(BaseModel):
    transcript: str
    scores: ScoreBreakdown
    strengths_weaknesses: StrengthWeakness


class PdfRequest(BaseModel):
    transcript: str
    scores: ScoreBreakdown
    summary: StrengthWeakness
