"""
Dataset preparation & deduplication pipeline for Rythu Sethu.

Scans downloaded image folders under datasets/raw/<dataset_id>/<raw_class>/*,
normalizes class names to canonical IDs in datasets/disease_cards/ap_disease_cards.json,
deduplicates exact MD5 and perceptual-hash (phash) matches across datasets
(preventing PlantExpertVQA <-> PlantVillage train/test leakage), and outputs
stratified datasets/splits/{train,val,test}.csv.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
from typing import Dict, List

import imagehash
import pandas as pd
from PIL import Image
from sklearn.model_selection import StratifiedShuffleSplit

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}

# Map common folder names from ICAR, PlantDoc, ARTEN, PlantVillage to canonical classIds.
LABEL_ALIASES: Dict[str, str] = {
    "bacterial_leaf_blight": "rice_bacterial_leaf_blight",
    "rice_bacterial_leaf_blight": "rice_bacterial_leaf_blight",
    "brown_spot": "rice_brown_spot",
    "rice_brown_spot": "rice_brown_spot",
    "false_smut": "rice_false_smut",
    "rice_false_smut": "rice_false_smut",
    "leaf_sheath_blight": "rice_sheath_blight",
    "sheath_blight": "rice_sheath_blight",
    "rice_sheath_blight": "rice_sheath_blight",
    "maydis_leaf_blight": "maize_maydis_leaf_blight",
    "corn_cercospora_leaf_spot": "maize_maydis_leaf_blight",
    "maize_maydis_leaf_blight": "maize_maydis_leaf_blight",
    "turcicum_leaf_blight": "maize_turcicum_leaf_blight",
    "corn_northern_leaf_blight": "maize_turcicum_leaf_blight",
    "maize_turcicum_leaf_blight": "maize_turcicum_leaf_blight",
    "chilli_leaf_curl": "chilli_leaf_curl",
    "leaf_curl": "chilli_leaf_curl",
    "healthy": "healthy_leaf",
    "healthy_leaf": "healthy_leaf",
    "rice_healthy": "healthy_leaf",
    "corn_healthy": "healthy_leaf",
    "maize_healthy": "healthy_leaf",
}


def normalize_label(raw_name: str) -> str:
    key = raw_name.strip().lower().replace(" ", "_").replace("-", "_")
    return LABEL_ALIASES.get(key, key)


def compute_hashes(img_path: Path) -> tuple[str, str]:
    md5 = hashlib.md5(img_path.read_bytes()).hexdigest()
    with Image.open(img_path) as img:
        phash = str(imagehash.phash(img.convert("RGB")))
    return md5, phash


def collect_records(raw_root: Path, valid_classes: set[str]) -> pd.DataFrame:
    rows: List[dict] = []
    seen_md5: set[str] = set()
    seen_phash: set[str] = set()

    for dataset_dir in sorted(raw_root.iterdir()):
        if not dataset_dir.is_dir():
            continue
        dataset_id = dataset_dir.name
        for img_path in dataset_dir.rglob("*"):
            if img_path.suffix.lower() not in IMAGE_EXTS:
                continue
            raw_class = img_path.parent.name
            canonical = normalize_label(raw_class)
            if valid_classes and canonical not in valid_classes:
                continue
            try:
                md5, phash = compute_hashes(img_path)
            except Exception:
                continue
            if md5 in seen_md5 or phash in seen_phash:
                continue
            seen_md5.add(md5)
            seen_phash.add(phash)
            rows.append(
                {
                    "filepath": str(img_path.resolve()),
                    "dataset_id": dataset_id,
                    "raw_class": raw_class,
                    "label": canonical,
                    "md5": md5,
                    "phash": phash,
                }
            )
    return pd.DataFrame(rows)


def main() -> None:
    parser = argparse.ArgumentParser(description="Prepare deduplicated crop disease splits.")
    parser.add_argument("--raw-dir", type=Path, default=Path("datasets/raw"))
    parser.add_argument("--cards", type=Path, default=Path("datasets/disease_cards/ap_disease_cards.json"))
    parser.add_argument("--out-dir", type=Path, default=Path("datasets/splits"))
    parser.add_argument("--val-size", type=float, default=0.15)
    parser.add_argument("--test-size", type=float, default=0.15)
    parser.add_argument("--seed", type=int, default=42)
    args = parser.parse_args()

    if not args.raw_dir.exists():
        raise FileNotFoundError(
            f"Raw dataset directory '{args.raw_dir}' not found. Download datasets per datasets/README.md first."
        )

    cards = json.loads(args.cards.read_text(encoding="utf-8"))
    valid_classes = {c["classId"] for c in cards}

    df = collect_records(args.raw_dir, valid_classes)
    if df.empty:
        raise RuntimeError(f"No matching labeled images found under '{args.raw_dir}'.")

    # Keep classes with at least 3 samples for stratified train/val/test split.
    counts = df["label"].value_counts()
    df = df[df["label"].isin(counts[counts >= 3].index)].reset_index(drop=True)

    holdout_frac = args.val_size + args.test_size
    s1 = StratifiedShuffleSplit(n_splits=1, test_size=holdout_frac, random_state=args.seed)
    train_idx, holdout_idx = next(s1.split(df, df["label"]))
    train_df = df.iloc[train_idx].reset_index(drop=True)
    holdout_df = df.iloc[holdout_idx].reset_index(drop=True)

    rel_test = args.test_size / holdout_frac
    s2 = StratifiedShuffleSplit(n_splits=1, test_size=rel_test, random_state=args.seed)
    val_idx, test_idx = next(s2.split(holdout_df, holdout_df["label"]))
    val_df = holdout_df.iloc[val_idx].reset_index(drop=True)
    test_df = holdout_df.iloc[test_idx].reset_index(drop=True)

    args.out_dir.mkdir(parents=True, exist_ok=True)
    train_df.to_csv(args.out_dir / "train.csv", index=False)
    val_df.to_csv(args.out_dir / "val.csv", index=False)
    test_df.to_csv(args.out_dir / "test.csv", index=False)

    print(f"Prepared deduplicated splits in {args.out_dir}:")
    print(f"  train={len(train_df)}, val={len(val_df)}, test={len(test_df)}, classes={df['label'].nunique()}")


if __name__ == "__main__":
    main()
