# Rythu Sethu — Stage 2 Dataset & ML Training Guide

## Folder Structure

```text
datasets/
├── manifest.json                 # Provenance, licenses, and deduplication rules
├── qa/
│   └── ap_agri_qa.json           # Verified multilingual AP Q&A records (en, te, ur)
├── disease_cards/
│   └── ap_disease_cards.json     # Canonical class taxonomy + localized symptom/treatment cards
├── raw/                          # Git-ignored: place downloaded archives/folders here
│   ├── icar_rice_maize/
│   ├── plant_doc/
│   ├── arten_multi_crop/
│   ├── plant_village/
│   ├── plant_expert_vqa/
│   └── digital_green/
├── processed/                    # Git-ignored: deduplicated, resized/cleaned images
└── splits/                       # Git-ignored: leakage-free train.csv / val.csv / test.csv
```

## Leakage Prevention Rules

1. **Never merge PlantExpertVQA + PlantVillage blindly**: PlantExpertVQA incorporates images from existing repositories. Always run `ml/scripts/prepare_datasets.py` so MD5 and perceptual hashes (`phash`) keep near-duplicates inside the same split.
2. **Real-world test integrity**: Keep `plant_doc` and real-field `icar_rice_maize` samples in a held-out evaluation split; never report training accuracy as test accuracy.
3. **License compliance**: Verify dataset terms (ICAR Data Use License, IP102 academic-only, Wheat Fungi registration) before redistributing weights or images.

## Running Training (Local GPU or Colab)

1. Download the datasets listed in `manifest.json` into `datasets/raw/<id>/` (with class subfolders under each dataset).
2. Create a Python 3.11 virtual environment and install dependencies:
   ```powershell
   py -3.11 -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r ml\requirements.txt
   ```
3. Prepare deduplicated splits:
   ```powershell
   python ml\scripts\prepare_datasets.py
   ```
4. Train the transfer-learning classifier:
   ```powershell
   python ml\scripts\train_classifier.py --model convnext_tiny --epochs 15 --batch-size 32
   ```
5. Evaluate on the held-out test set (generates `ml/artifacts/eval_report.json`):
   ```powershell
   python ml\scripts\evaluate_model.py
   ```
6. Start the FastAPI inference service (for Stage 4 integration with Express):
   ```powershell
   uvicorn ml.app:app --host 0.0.0.0 --port 8000
   ```
