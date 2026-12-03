"""
FastAPI crop-disease inference service for Rythu Sethu.
Provides confidence-aware predictions with AP disease-card lookup and expert referral.
"""

from __future__ import annotations

import io
import json
from pathlib import Path
from typing import Any, Dict

import timm
import torch
from fastapi import FastAPI, File, HTTPException, UploadFile
from PIL import Image
from torchvision import transforms

CHECKPOINT_PATH = Path("ml/artifacts/best_model.pt")
CARDS_PATH = Path("datasets/disease_cards/ap_disease_cards.json")
CONFIDENCE_THRESHOLD = 0.65

app = FastAPI(title="Rythu Sethu Crop Disease ML Service", version="1.0.0")

_state: Dict[str, Any] = {"model": None, "ckpt": None, "transform": None, "cards": {}}


@app.on_event("startup")
def load_assets() -> None:
    if CARDS_PATH.exists():
        cards_list = json.loads(CARDS_PATH.read_text(encoding="utf-8"))
        _state["cards"] = {c["classId"]: c for c in cards_list}

    if CHECKPOINT_PATH.exists():
        ckpt = torch.load(CHECKPOINT_PATH, map_location="cpu", weights_only=False)
        classes = sorted(ckpt["class_to_idx"].keys(), key=lambda c: ckpt["class_to_idx"][c])
        model = timm.create_model(ckpt["model_name"], pretrained=False, num_classes=len(classes))
        model.load_state_dict(ckpt["state_dict"])
        model.eval()
        _state["model"] = model
        _state["ckpt"] = ckpt
        _state["classes"] = classes
        _state["transform"] = transforms.Compose(
            [
                transforms.Resize((ckpt["img_size"], ckpt["img_size"])),
                transforms.ToTensor(),
                transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
            ]
        )


@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "model_loaded": _state["model"] is not None,
        "disease_cards_loaded": len(_state["cards"]),
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)) -> dict:
    if _state["model"] is None:
        raise HTTPException(
            status_code=503,
            detail="Trained model checkpoint not found at ml/artifacts/best_model.pt.",
        )

    raw = await file.read()
    try:
        img = Image.open(io.BytesIO(raw)).convert("RGB")
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image file: {exc}") from exc

    tensor = _state["transform"](img).unsqueeze(0)
    with torch.no_grad():
        probs = torch.softmax(_state["model"](tensor), dim=1).squeeze(0)

    top_probs, top_indices = torch.topk(probs, k=min(3, probs.numel()))
    classes = _state["classes"]
    top_k = [
        {"classId": classes[idx.item()], "confidence": round(prob.item(), 4)}
        for prob, idx in zip(top_probs, top_indices)
    ]

    best = top_k[0]
    uncertain = best["confidence"] < CONFIDENCE_THRESHOLD
    card = _state["cards"].get(best["classId"])

    return {
        "predictedClass": best["classId"],
        "confidence": best["confidence"],
        "uncertain": uncertain,
        "topK": top_k,
        "diseaseCard": card if not uncertain else None,
        "referralMessage": (
            "Prediction confidence is below threshold. Please consult your nearest RBK Village Agriculture Assistant (VAA) or KVK expert before applying treatments."
            if uncertain
            else None
        ),
    }
