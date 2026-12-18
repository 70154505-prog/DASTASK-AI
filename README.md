# DASTAK AI

DASTAK AI is a local academic prototype for pre-checking synthetic documents. It combines OCR, image-quality checks, document classification, cross-document field comparison, readiness scoring, multilingual guidance, and PDF reports.

> This is not an official government or NADRA service. Use only synthetic or fictional sample documents. It cannot verify identity, authenticity, or legal validity.

## Project structure

- `frontend/`: React, TypeScript, Vite, and Tailwind CSS application
- `backend/`: FastAPI API, SQLite storage, OCR, ML, and report generation
- `data/sample_synthetic/`: fictional sample documents and dataset manifest
- `models/`: local document-classifier artifact and metadata
- `scripts/`: dataset preparation, training, and evaluation scripts
- `docs/`: architecture, dataset, and model evaluation notes

## Requirements

- Node.js 20.19+ or 22.12+
- Python 3.11 recommended

## Backend setup

From the repository root in PowerShell:

```powershell
python -m venv backend\.venv
backend\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
python -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000
```

The API is available at `http://127.0.0.1:8000`; OpenAPI documentation is at `/docs`.

## Frontend setup

In a second PowerShell terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://127.0.0.1:5173`. Vite proxies `/api` requests to the backend on port 8000.

## Validation

```powershell
cd backend
python -m pytest -q
cd ..\frontend
npm run build
npm audit
```

## Model behavior

The bundled classifier is trained only on a small synthetic dataset. If its artifact is absent or cannot load, the API enters explicit demo mode and allows manual category selection. Visual anomaly screening intentionally reports `Not configured` because no evaluated tampering dataset is bundled.

Uploaded files and metadata are stored locally. Delete sessions from the About & Privacy screen when finished.