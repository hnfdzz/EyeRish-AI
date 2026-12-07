import gc
import io
import os
import threading
from pathlib import Path
from typing import Optional

# Wajib diletakkan SEBELUM import tensorflow agar tidak memakan ratusan MB RAM ekstra
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "2"
os.environ["TF_ENABLE_ONEDNN_OPTS"] = "0"

import cv2
import numpy as np
import tensorflow as tf
from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, UnidentifiedImageError

tf.config.threading.set_intra_op_parallelism_threads(1)
tf.config.threading.set_inter_op_parallelism_threads(1)

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

MODEL_PATH = Path(os.getenv(
    "EYERISH_MODEL_PATH",
    str(BASE_DIR / "model" / "eyerish_efficientnetb0.keras"),
))
MODEL_VERSION = os.getenv("EYERISH_MODEL_VERSION", "eyerish-efficientnetb0-v1")
IMAGE_SIZE = (224, 224)
ALLOWED_FORMATS = {"JPEG", "PNG", "WEBP"}
GRADE_LABELS = [
    "No DR",
    "Mild",
    "Moderate",
    "Severe",
    "Proliferative DR",
]

app = FastAPI(
    title="Eyerish DR Screening API",
    version="1.0.0",
    description="Academic diabetic-retinopathy screening inference API.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://eyerish-ai.vercel.app",
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model: Optional[tf.keras.Model] = None
model_load_error: Optional[str] = None
is_loading_model: bool = False
inference_lock = threading.Lock()


def load_model() -> None:
    global model, model_load_error, is_loading_model
    if is_loading_model or model is not None:
        return
    is_loading_model = True

    if not MODEL_PATH.is_file():
        model = None
        model_load_error = (
            f"Model file not found: {MODEL_PATH}. "
            "Place eyerish_efficientnetb0.keras in backend/model/."
        )
        print(f"[Eyerish] {model_load_error}")
        is_loading_model = False
        return

    try:
        print(f"[Eyerish] Loading model in background: {MODEL_PATH}")
        loaded = tf.keras.models.load_model(MODEL_PATH, compile=False)
        model = loaded
        model_load_error = None
        print(f"[Eyerish] Model loaded successfully: {MODEL_PATH}")
    except Exception as exc:
        model = None
        model_load_error = f"Failed to load model: {type(exc).__name__}: {exc}"
        print(f"[Eyerish] {model_load_error}")
    finally:
        is_loading_model = False
        gc.collect()


@app.on_event("startup")
def startup_event() -> None:
    threading.Thread(target=load_model, daemon=True).start()


def preprocess_image(image_bytes: bytes) -> np.ndarray:
    try:
        with Image.open(io.BytesIO(image_bytes)) as source:
            if source.format not in ALLOWED_FORMATS:
                raise ValueError(
                    "Only JPEG, PNG, and WEBP images are supported."
                )
            img = np.asarray(source.convert("RGB"))
    except (UnidentifiedImageError, OSError) as exc:
        raise ValueError(
            "The uploaded file is not a valid image or is corrupted."
        ) from exc

    gray_img = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
    mask = gray_img > 7

    if mask.any():
        rows = mask.any(axis=1)
        cols = mask.any(axis=0)
        img = img[np.ix_(rows, cols)]

    img = cv2.resize(img, IMAGE_SIZE)
    blurred = cv2.GaussianBlur(img, (0, 0), 10)
    img = cv2.addWeighted(img, 4, blurred, -4, 128)
    img = img.astype(np.float32)

    del gray_img, mask, blurred
    gc.collect()

    return np.expand_dims(img, axis=0)


def get_probabilities(prediction: np.ndarray) -> np.ndarray:
    values = np.asarray(prediction, dtype=np.float64).reshape(-1)

    if values.size != 5:
        raise RuntimeError(
            f"Model must return exactly 5 class values; received {values.size}."
        )
    if not np.all(np.isfinite(values)):
        raise RuntimeError("Model returned non-finite prediction values.")

    if np.all(values >= 0.0) and np.all(values <= 1.0) and np.isclose(values.sum(), 1.0, atol=1e-3):
        return values

    shifted = values - np.max(values)
    exp_values = np.exp(shifted)
    return exp_values / np.sum(exp_values)


@app.get("/")
def health_check():
    return {
        "status": "ok",
        "model_loaded": model is not None,
        "is_loading_model": is_loading_model,
        "model_version": MODEL_VERSION,
        "model_path": str(MODEL_PATH),
        "model_error": model_load_error,
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if model is None:
        if not is_loading_model:
            threading.Thread(target=load_model, daemon=True).start()
        raise HTTPException(
            status_code=503,
            detail="AI model is still warming up in background. Please try again in 15 seconds.",
        )

    if file.content_type not in {"image/jpeg", "image/png", "image/webp"}:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Upload a JPEG, PNG, or WEBP image.",
        )

    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    input_tensor = None
    raw_prediction = None

    try:
        input_tensor = preprocess_image(image_bytes)
        del image_bytes
        gc.collect()

        with inference_lock:
            raw_prediction = model(input_tensor, training=False).numpy()
        probabilities = get_probabilities(raw_prediction)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Model inference failed: {type(exc).__name__}: {exc}",
        ) from exc
    finally:
        if input_tensor is not None:
            del input_tensor
        if raw_prediction is not None:
            del raw_prediction
        gc.collect()

    predicted_grade = int(np.argmax(probabilities))
    confidence = float(probabilities[predicted_grade])
    rounded_probs = [round(float(value), 6) for value in probabilities]

    return {
        "predicted_grade": predicted_grade,
        "predicted_label": GRADE_LABELS[predicted_grade],
        "confidence": round(confidence, 6),
        "probabilities": {
            label: prob for label, prob in zip(GRADE_LABELS, rounded_probs)
        },
        "model_version": MODEL_VERSION,
    }
