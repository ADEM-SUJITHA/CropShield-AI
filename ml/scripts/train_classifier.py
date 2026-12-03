"""
Transfer-learning crop disease classifier training script for Rythu Sethu.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Dict

import numpy as np
import pandas as pd
import timm
import torch
import torch.nn as nn
from PIL import Image
from torch.utils.data import DataLoader, Dataset
from torchvision import transforms


class LeafImageDataset(Dataset):
    def __init__(self, csv_path: Path, class_to_idx: Dict[str, int], transform) -> None:
        self.df = pd.read_csv(csv_path)
        self.class_to_idx = class_to_idx
        self.transform = transform

    def __len__(self) -> int:
        return len(self.df)

    def __getitem__(self, idx: int):
        row = self.df.iloc[idx]
        img = Image.open(row["filepath"]).convert("RGB")
        return self.transform(img), self.class_to_idx[row["label"]]


def evaluate_epoch(model: nn.Module, loader: DataLoader, criterion: nn.Module, device: torch.device):
    model.eval()
    total_loss, correct, total = 0.0, 0, 0
    with torch.no_grad():
        for images, targets in loader:
            images, targets = images.to(device), targets.to(device)
            logits = model(images)
            loss = criterion(logits, targets)
            total_loss += loss.item() * targets.size(0)
            correct += (logits.argmax(dim=1) == targets).sum().item()
            total += targets.size(0)
    return total_loss / max(1, total), correct / max(1, total)


def main() -> None:
    parser = argparse.ArgumentParser(description="Train crop disease transfer-learning model.")
    parser.add_argument("--splits-dir", type=Path, default=Path("datasets/splits"))
    parser.add_argument("--artifacts-dir", type=Path, default=Path("ml/artifacts"))
    parser.add_argument("--model", type=str, default="convnext_tiny")
    parser.add_argument("--img-size", type=int, default=224)
    parser.add_argument("--epochs", type=int, default=15)
    parser.add_argument("--batch-size", type=int, default=32)
    parser.add_argument("--lr", type=float, default=3e-4)
    args = parser.parse_args()

    train_csv = args.splits_dir / "train.csv"
    val_csv = args.splits_dir / "val.csv"
    if not train_csv.exists() or not val_csv.exists():
        raise FileNotFoundError("Missing train/val splits. Run ml/scripts/prepare_datasets.py first.")

    train_df = pd.read_csv(train_csv)
    classes = sorted(train_df["label"].unique().tolist())
    class_to_idx = {c: i for i, c in enumerate(classes)}

    train_tf = transforms.Compose(
        [
            transforms.RandomResizedCrop(args.img_size, scale=(0.75, 1.0)),
            transforms.RandomHorizontalFlip(),
            transforms.RandomRotation(15),
            transforms.ColorJitter(brightness=0.2, contrast=0.2, saturation=0.15),
            transforms.ToTensor(),
            transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
        ]
    )
    eval_tf = transforms.Compose(
        [
            transforms.Resize((args.img_size, args.img_size)),
            transforms.ToTensor(),
            transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
        ]
    )

    train_ds = LeafImageDataset(train_csv, class_to_idx, train_tf)
    val_ds = LeafImageDataset(val_csv, class_to_idx, eval_tf)

    train_loader = DataLoader(train_ds, batch_size=args.batch_size, shuffle=True, num_workers=2)
    val_loader = DataLoader(val_ds, batch_size=args.batch_size, shuffle=False, num_workers=2)

    counts = train_df["label"].value_counts().reindex(classes).values.astype(np.float32)
    weights = torch.tensor(counts.sum() / (len(classes) * counts), dtype=torch.float32)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = timm.create_model(args.model, pretrained=True, num_classes=len(classes)).to(device)
    criterion = nn.CrossEntropyLoss(weight=weights.to(device))
    optimizer = torch.optim.AdamW(model.parameters(), lr=args.lr, weight_decay=1e-4)
    scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=args.epochs)

    args.artifacts_dir.mkdir(parents=True, exist_ok=True)
    best_val_acc = 0.0
    history = []

    for epoch in range(1, args.epochs + 1):
        model.train()
        train_loss, train_correct, total = 0.0, 0, 0
        for images, targets in train_loader:
            images, targets = images.to(device), targets.to(device)
            optimizer.zero_grad()
            logits = model(images)
            loss = criterion(logits, targets)
            loss.backward()
            optimizer.step()
            train_loss += loss.item() * targets.size(0)
            train_correct += (logits.argmax(dim=1) == targets).sum().item()
            total += targets.size(0)

        scheduler.step()
        tr_loss, tr_acc = train_loss / max(1, total), train_correct / max(1, total)
        val_loss, val_acc = evaluate_epoch(model, val_loader, criterion, device)
        history.append(
            {
                "epoch": epoch,
                "train_loss": round(tr_loss, 4),
                "train_acc": round(tr_acc, 4),
                "val_loss": round(val_loss, 4),
                "val_acc": round(val_acc, 4),
            }
        )
        print(
            f"Epoch {epoch:02d}/{args.epochs} | train_loss={tr_loss:.4f} train_acc={tr_acc:.4f} | val_loss={val_loss:.4f} val_acc={val_acc:.4f}"
        )

        if val_acc >= best_val_acc:
            best_val_acc = val_acc
            torch.save(
                {
                    "model_name": args.model,
                    "img_size": args.img_size,
                    "class_to_idx": class_to_idx,
                    "state_dict": model.state_dict(),
                },
                args.artifacts_dir / "best_model.pt",
            )

    (args.artifacts_dir / "training_history.json").write_text(
        json.dumps(history, indent=2), encoding="utf-8"
    )
    print(f"Saved best checkpoint (val_acc={best_val_acc:.4f}) to {args.artifacts_dir / 'best_model.pt'}")


if __name__ == "__main__":
    main()
