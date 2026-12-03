"""
Held-out test evaluation script for Rythu Sethu's crop disease classifier.
Computes accuracy, macro precision/recall/F1, per-class metrics, and confusion matrix.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import pandas as pd
import timm
import torch
from PIL import Image
from sklearn.metrics import classification_report, confusion_matrix
from torch.utils.data import DataLoader, Dataset
from torchvision import transforms


class EvalDataset(Dataset):
    def __init__(self, csv_path: Path, class_to_idx: dict[str, int], transform) -> None:
        self.df = pd.read_csv(csv_path)
        self.class_to_idx = class_to_idx
        self.transform = transform

    def __len__(self) -> int:
        return len(self.df)

    def __getitem__(self, idx: int):
        row = self.df.iloc[idx]
        img = Image.open(row["filepath"]).convert("RGB")
        return self.transform(img), self.class_to_idx[row["label"]]


def main() -> None:
    parser = argparse.ArgumentParser(description="Evaluate trained classifier on held-out test.csv")
    parser.add_argument("--checkpoint", type=Path, default=Path("ml/artifacts/best_model.pt"))
    parser.add_argument("--test-csv", type=Path, default=Path("datasets/splits/test.csv"))
    parser.add_argument("--out", type=Path, default=Path("ml/artifacts/eval_report.json"))
    args = parser.parse_args()

    if not args.checkpoint.exists() or not args.test_csv.exists():
        raise FileNotFoundError("Checkpoint or test.csv missing. Train model first.")

    ckpt = torch.load(args.checkpoint, map_location="cpu", weights_only=False)
    class_to_idx: dict[str, int] = ckpt["class_to_idx"]
    idx_to_class = [c for c, _ in sorted(class_to_idx.items(), key=lambda kv: kv[1])]

    tf = transforms.Compose(
        [
            transforms.Resize((ckpt["img_size"], ckpt["img_size"])),
            transforms.ToTensor(),
            transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
        ]
    )

    ds = EvalDataset(args.test_csv, class_to_idx, tf)
    loader = DataLoader(ds, batch_size=32, shuffle=False)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = timm.create_model(ckpt["model_name"], pretrained=False, num_classes=len(idx_to_class))
    model.load_state_dict(ckpt["state_dict"])
    model.to(device).eval()

    y_true, y_pred = [], []
    with torch.no_grad():
        for images, targets in loader:
            logits = model(images.to(device))
            y_pred.extend(logits.argmax(dim=1).cpu().tolist())
            y_true.extend(targets.tolist())

    report = classification_report(y_true, y_pred, target_names=idx_to_class, output_dict=True, zero_division=0)
    cm = confusion_matrix(y_true, y_pred).tolist()

    payload = {
        "model": ckpt["model_name"],
        "test_samples": len(y_true),
        "classes": idx_to_class,
        "metrics": report,
        "confusion_matrix": cm,
    }
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Evaluation saved to {args.out}. Test accuracy: {report['accuracy']:.4f}")


if __name__ == "__main__":
    main()
