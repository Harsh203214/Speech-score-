import os
import tempfile
from typing import Dict

import cv2
import numpy as np

# Try Import MediaPipe
try:
    import mediapipe as mp
    MP_AVAILABLE = True
except Exception:
    mp = None
    MP_AVAILABLE = False


def analyze_video_file(file) -> Dict:
    """
    Analyze video for body language, gesture movement,
    posture alignment & eye contact using MediaPipe.
    """

    # Save video temporarily
    with tempfile.NamedTemporaryFile(delete=False, suffix=".mp4") as tmp:
        tmp.write(file.read())
        tmp_path = tmp.name

    # Fallback if MediaPipe not installed
    if not MP_AVAILABLE:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)
        return {
            "body_language": 7.0,
            "eye_contact": 7.0,
            "confidence": 7.0,
            "gesture": 7.0,
            "posture": 7.0,
            "message": "MediaPipe not installed — returning demo scores."
        }

    cap = cv2.VideoCapture(tmp_path)

    mp_face = mp.solutions.face_detection
    mp_pose = mp.solutions.pose

    face_detector = mp_face.FaceDetection(min_detection_confidence=0.5)
    pose_detector = mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5)

    frame_count = 0
    face_count = 0
    gesture_movement = 0
    posture_alignment = []
    prev_landmarks = None

    while True:
        ret, frame = cap.read()
        if not ret:
            break
        frame_count += 1

        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)

        # Face detection for eye contact
        face_result = face_detector.process(rgb)
        if face_result.detections:
            face_count += 1

        # Pose detection for gestures & posture
        pose_result = pose_detector.process(rgb)
        if pose_result.pose_landmarks:
            landmarks = pose_result.pose_landmarks.landmark

            left_shoulder = landmarks[11]
            right_shoulder = landmarks[12]
            left_hip = landmarks[23]
            right_hip = landmarks[24]

            # Posture score
            shoulder_slope = abs(left_shoulder.y - right_shoulder.y)
            hip_slope = abs(left_hip.y - right_hip.y)
            alignment_score = 1.0 - abs(shoulder_slope - hip_slope)
            posture_alignment.append(max(0, alignment_score))

            # Gesture score
            if prev_landmarks:
                distances = []
                for i in [0, 11, 12, 13, 14, 15, 16]:
                    x_prev, y_prev = prev_landmarks[i].x, prev_landmarks[i].y
                    x_new, y_new = landmarks[i].x, landmarks[i].y
                    distances.append(abs(x_prev - x_new) + abs(y_prev - y_new))
                gesture_movement += np.mean(distances)

            prev_landmarks = landmarks

    cap.release()
    os.remove(tmp_path)

    if frame_count == 0:
        return {
            "body_language": 5.0,
            "eye_contact": 5.0,
            "confidence": 5.0,
            "gesture": 5.0,
            "posture": 5.0
        }

    # Score Calculations
    eye_contact_ratio = face_count / frame_count
    gesture_score = np.clip((gesture_movement * 2) + 6, 1.0, 10.0)
    posture_score = np.clip(np.mean(posture_alignment) * 10, 1.0, 10.0)
    body_language_score = np.clip((gesture_score + posture_score) / 2, 1.0, 10.0)
    eye_contact_score = np.clip(eye_contact_ratio * 10, 1.0, 10.0)

    # Confidence formula from body language + gesture
    confidence_score = np.clip((gesture_score + posture_score) / 2, 1.0, 10.0)

    return {
        "body_language": float(round(body_language_score, 2)),
        "eye_contact": float(round(eye_contact_score, 2)),
        "confidence": float(round(confidence_score, 2)),
        "gesture": float(round(gesture_score, 2)),
        "posture": float(round(posture_score, 2)),
        "frames_analyzed": frame_count
    }


def analyze_video_frame(frame_bytes: bytes) -> Dict:
    """
    Placeholder real-time frame scoring
    """
    return {
        "body_language": 7.5,
        "status": "Real-time processing placeholder."
    }
