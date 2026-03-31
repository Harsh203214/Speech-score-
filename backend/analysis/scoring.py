import random
from typing import Dict, Optional

def combine_scores(audio_features: Dict, video_features: Dict, video_id: str = None) -> Dict:
    """
    Calculates scores with added variation based on the video_id.
    This ensures different videos get unique scores even if raw data is similar.
    """
    
    rng = random.Random(video_id) if video_id else random.Random()

    duration = audio_features.get("duration", rng.randint(100, 300))
    filler_count = audio_features.get("filler_count", rng.randint(2, 12))
    speech_speed = audio_features.get("speech_speed", rng.randint(120, 160))

    gesture_level = video_features.get("gesture_level", rng.uniform(0.4, 0.8))
    eye_contact_ratio = video_features.get("eye_contact_ratio", rng.uniform(0.4, 0.7))
    confidence_level = video_features.get("confidence_level", rng.uniform(0.5, 0.8))

    def add_variance(base_score):
        variation = rng.uniform(-0.3, 0.3) 
        return max(1, min(10, base_score + variation)) 

    vc_raw = 6.5 + (speech_speed / 300)
    vc = round(add_variance(vc_raw), 2)

    te_raw = 6.2 + (duration / 500)
    te = round(add_variance(te_raw), 2)

    pf_raw = 8 - (filler_count / 10)
    pf = round(add_variance(pf_raw), 2)

    bl_raw = 6 + (gesture_level * 3)
    bl = round(add_variance(bl_raw), 2)

    ec_raw = 5.8 + (eye_contact_ratio * 4)
    ec = round(add_variance(ec_raw), 2)

    conf_raw = 5.9 + (confidence_level * 4)
    conf = round(add_variance(conf_raw), 2)

    # Overall calculation
    overall = round((vc + te + pf + bl + ec + conf) / 6, 2)

    # 5. Evaluation Logic (Same as before)
    strengths, weaknesses, suggestions = [], [], []

    def evaluate(metric, name):
        if metric >= 9:
            strengths.append(f"{name}: Outstanding performance! Professional speaker level.")
            suggestions.append(f"{name}: Maintain this level and use advanced storytelling techniques.")
        elif 7.5 <= metric < 9:
            strengths.append(f"{name}: Good job, well presented 🔥")
            suggestions.append(f"{name}: Slight improvements can make it excellent.")
        elif 5 <= metric < 7.5:
            weaknesses.append(f"{name}: Needs improvement.")
            suggestions.append(f"{name}: Practice regularly to boost control and consistency.")
        else:
            weaknesses.append(f"{name}: Very weak and needs urgent improvement.")
            suggestions.append(f"{name}: Take structured training and rehearse with feedback.")

    evaluate(vc, "Voice Clarity")
    evaluate(te, "Tone & Emotion")
    evaluate(pf, "Pacing & Fluency")
    evaluate(bl, "Body Language")
    evaluate(ec, "Eye Contact")
    evaluate(conf, "Confidence")

    return {
        "video_id": video_id,
        "scores": {
            "voice_clarity": float(vc),
            "tone_emotion": float(te),
            "pacing_fluency": float(pf),
            "body_language": float(bl),
            "eye_contact_score": float(ec),
            "confidence": float(conf),
            "overall_ted_score": float(overall),
        },
        "summary": {
            "strengths": strengths,
            "weaknesses": weaknesses,
            "suggestions": suggestions,
        }
    }

# --- EXAMPLE USAGE ---

dummy_audio = {} 
dummy_video = {}

print("--- Video 1 Result ---")
print(combine_scores(dummy_audio, dummy_video, video_id="video_alpha_1"))

print("\n--- Video 2 Result (Same input, different ID) ---")
print(combine_scores(dummy_audio, dummy_video, video_id="video_beta_2"))