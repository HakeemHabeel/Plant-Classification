from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from app.model import load_model, predict_image
import json

app = FastAPI()

# --- CORS setup ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://127.0.0.1:5173"] for stricter
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Load model once ---
model = load_model()

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    return predict_image(model, await file.read())

@app.get("/metrics")
async def metrics():
    with open("metrics.json") as f:
        return json.load(f)
