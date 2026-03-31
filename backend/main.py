from fastapi import FastAPI, File, UploadFile, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import io

# Import internal modules
from models.schemas import AnalysisResult, ScoreBreakdown, StrengthWeakness, PdfRequest
from analysis.audio_analysis import analyze_audio_file, analyze_audio_chunk
from analysis.video_analysis import analyze_video_file, analyze_video_frame
from analysis.scoring import combine_scores

from reportlab.pdfgen import canvas

app = FastAPI(title="Speech Score API")

# ------------------ CORS Setup --------------------
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

# ---------------------------------------------------
#   TEST ROUTE (checking backend works)
# ---------------------------------------------------
@app.get("/api/test")
def test_api():
    return {"message": "Backend Connected Successfully 🎉"}

# ---------------------------------------------------
#               APIs for Upload Analysis
# ---------------------------------------------------

@app.post("/api/analyze/upload/video", response_model=AnalysisResult)
async def analyze_video_endpoint(
    video: UploadFile = File(...),
    audio: UploadFile = File(None)
):
    # Audio Processing (optional)
    if audio:
        audio_features = analyze_audio_file(audio.file)
    else:
        audio_features = {
            "transcript": "Audio not provided",
            "voice_clarity": 7.0,
            "tone_emotion": 7.0,
            "pacing_fluency": 7.0
        }

    # Video processing
    video_features = analyze_video_file(video.file)

    # Score combination
    combined = combine_scores(audio_features, video_features)

    result = AnalysisResult(
        transcript=audio_features["transcript"],
        scores=ScoreBreakdown(**combined["scores"]),
        strengths_weaknesses=StrengthWeakness(**combined["summary"])
    )
    return result


@app.post("/api/analyze/upload/audio", response_model=AnalysisResult)
async def analyze_audio_only_endpoint(
    audio: UploadFile = File(...),
):
    audio_features = analyze_audio_file(audio.file)
    video_features = {"body_language": 7.0}

    combined = combine_scores(audio_features, video_features)

    result = AnalysisResult(
        transcript=audio_features["transcript"],
        scores=ScoreBreakdown(**combined["scores"]),
        strengths_weaknesses=StrengthWeakness(**combined["summary"])
    )
    return result

# ---------------------------------------------------
#            WebSocket Real-Time Streaming
# ---------------------------------------------------

@app.websocket("/api/stream/audio")
async def stream_audio(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            chunk = await websocket.receive_bytes()
            partial = analyze_audio_chunk(chunk)
            await websocket.send_json(partial)
    except WebSocketDisconnect:
        print("Audio stream ended")


@app.websocket("/api/stream/video")
async def stream_video(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            frame_bytes = await websocket.receive_bytes()
            partial = analyze_video_frame(frame_bytes)
            await websocket.send_json(partial)
    except WebSocketDisconnect:
        print("Video stream ended")

# ---------------------------------------------------
#                   PDF Report
# ---------------------------------------------------

@app.post("/api/report/pdf")
async def generate_pdf_report(data: PdfRequest):
    buffer = io.BytesIO()
    c = canvas.Canvas(buffer)

    c.setFont("Helvetica-Bold", 18)
    c.drawString(50, 800, "Speech Score Report")

    y = 770
    c.setFont("Helvetica", 12)

    c.drawString(50, y, f"Voice Clarity: {data.scores.voice_clarity}/10")
    y -= 20
    c.drawString(50, y, f"Tone & Emotion: {data.scores.tone_emotion}/10")
    y -= 20
    c.drawString(50, y, f"Pacing & Fluency: {data.scores.pacing_fluency}/10")
    y -= 20
    c.drawString(50, y, f"Body Language: {data.scores.body_language}/10")
    y -= 30
    c.drawString(50, y, f"Overall TED-style Score: {data.scores.overall_ted_score}/10")

    y -= 40
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y, "Strengths")
    y -= 20
    c.setFont("Helvetica", 12)
    for s in data.summary.strengths:
        c.drawString(60, y, f"- {s}")
        y -= 15

    y -= 25
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y, "Weaknesses")
    y -= 20
    c.setFont("Helvetica", 12)
    for w in data.summary.weaknesses:
        c.drawString(60, y, f"- {w}")
        y -= 15

    y -= 25
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y, "Suggestions")
    y -= 20
    c.setFont("Helvetica", 12)
    for sug in data.summary.suggestions:
        c.drawString(60, y, f"- {sug}")
        y -= 15

    c.save()
    buffer.seek(0)

    return FileResponse(
        buffer,
        media_type="application/pdf",
        filename="speech_score_report.pdf"
    )

# ---------------- Run Server ----------------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
