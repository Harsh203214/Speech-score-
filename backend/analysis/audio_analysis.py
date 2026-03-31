import os
import tempfile
from typing import Dict, Optional

import numpy as np

# Try to import Whisper (ASR)
try:
    import whisper  # pip install -U openai-whisper
    WHISPER_AVAILABLE = True
except Exception:
    whisper = None
    WHISPER_AVAILABLE = False

# ---------------------------
#  Whisper Model Lazy Loader
# ---------------------------

_whisper_model = None


def _get_whisper_model() -> Optional["whisper.Whisper"]:
    """
    Lazy-load Whisper model on first use.
    You can change 'base' to 'small', 'medium', etc. if GPU available.
    """
    global _whisper_model
    if not WHISPER_AVAILABLE:
        return None

    if _whisper_model is None:
        # 'base' is a good balance between speed and quality
        _whisper_model = whisper.load_model("base")
    return _whisper_model


# ---------------------------
#  Core ASR + Feature Logic
# ---------------------------

def run_whisper(file_path: str) -> str:
    """
    Run Whisper ASR on given audio file and return transcript text.
    Supports formats like: wav, mp3, m4a, webm, mp4, etc.
    """
    model = _get_whisper_model()

    # If whisper not available, return fallback text
    if model is None:
        return (
            "Whisper model not installed. This is a placeholder transcript. "
            "Install whisper + torch to get real speech-to-text."
        )

    # language=None lets Whisper auto-detect. You can force 'en' if needed.
    result = model.transcribe(file_path, language=None)
    return result.get("text", "").strip()


def extract_speech_features(transcript: str) -> Dict:
    """
    Simple, interpretable speech feature extraction from transcript text.
    This does NOT use audio prosody yet (no pitch/energy), but you can extend.
    """

    # Basic stats
    words = transcript.split()
    num_words = len(words)

    # Naive filler word analysis (English + some common ones)
    filler_tokens = [
        "um", "uh", "like", "you know", "so", "actually",
        "basically", "hmm", "na", "matlab"
    ]

    lower_text = transcript.lower()
    filler_count = 0
    for f in filler_tokens:
        filler_count += lower_text.split().count(f)

    # Very rough scoring logic (placeholder, you can tune):
    #
    # Voice clarity: more words and fewer fillers → better
    clarity_base = 6.0
    clarity_bonus = min(3.0, num_words / 50.0)  # up to +3 if speech is decently long
    clarity_penalty = min(2.0, filler_count * 0.2)
    voice_clarity = np.clip(clarity_base + clarity_bonus - clarity_penalty, 1.0, 10.0)

    # Tone & emotion: for now, assume mid-high score (you can add sentiment model later)
    tone_emotion = 7.5

    # Pacing & fluency: fewer fillers → better pacing
    pacing_base = 7.0
    pacing_penalty = min(4.0, filler_count * 0.3)
    pacing_fluency = np.clip(pacing_base - pacing_penalty, 1.0, 10.0)

    return {
        "transcript": transcript,
        "voice_clarity": float(round(voice_clarity, 2)),
        "tone_emotion": float(round(tone_emotion, 2)),
        "pacing_fluency": float(round(pacing_fluency, 2)),
        "filler_count": int(filler_count),
        "num_words": int(num_words),
    }


def analyze_audio_file(file) -> Dict:
    """
    Main function used by FastAPI endpoints for uploaded audio.

    Parameters
    ----------
    file : SpooledTemporaryFile / file-like
        The audio file from UploadFile.file (FastAPI).

    Returns
    -------
    Dict
        Keys:
        - transcript
        - voice_clarity
        - tone_emotion
        - pacing_fluency
        - filler_count
    """
    # Save uploaded file to a temporary path
    with tempfile.NamedTemporaryFile(delete=False, suffix=".audio") as tmp:
        # .audio extension is generic; Whisper can auto-detect based on content.
        tmp.write(file.read())
        tmp_path = tmp.name

    try:
        # Run ASR
        transcript = run_whisper(tmp_path)

        # Extract simple NLP-based features
        features = extract_speech_features(transcript)
    finally:
        # Clean up temp file
        if os.path.exists(tmp_path):
            os.remove(tmp_path)

    return features


# ---------------------------
#  Real-time Chunk Stub
# ---------------------------

def analyze_audio_chunk(chunk: bytes) -> Dict:
    """
    Real-time audio chunk analysis (for WebSocket streaming).

    Full real-time ASR is complex (needs buffering & VAD).
    For now, this returns neutral mid scores as a placeholder
    so your WebSocket route works without crashing.

    You can upgrade later to:
    - buffer chunks until ~5 seconds
    - save to temp file
    - run Whisper on sliding window
    - return partial transcript + scores
    """
    # TODO: implement real-time streaming logic
    # Placeholder: neutral but decent live feedback
    return {
        "partial_scores": {
            "voice_clarity": 7.0,
            "tone_emotion": 7.0,
            "pacing_fluency": 7.0,
        },
        "message": "Real-time analysis placeholder. Implement streaming ASR for true live feedback."
    }
