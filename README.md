# Cyberbullying Detection & Sentiment Analysis Research Platform

This project is a Final Year Project–style **research dashboard** that combines:

- **Data Science / ML (Notebook-first)**: `notebooks/cyber_bullying.ipynb` remains the primary ML implementation (EDA, preprocessing, training, evaluation, visualization export).
- **Backend (FastAPI)**: Loads notebook-exported models/artifacts and serves real predictions + metrics + charts.
- **Frontend (Next.js 15)**: Professional analytics portal UI (not a chat UI) that visualizes notebook outputs.

## Project structure

```text
project-root/
├── datasets/
│   ├── raw/
│   └── processed/
├── backend/
├── frontend/
├── notebooks/
├── outputs/
├── saved_models/
└── public/
   └── images/
```

> Note: Your current notebook lives at `notebooks/cyber_bullying.ipynb`.

## First-time setup (recommended order)

1. **Run the notebook**
   - Install notebook dependencies:

```bash
pip install -r notebooks/requirements.txt
```

   - Open `notebooks/cyber_bullying.ipynb`
   - Run all cells
   - This will:
     - Download dataset to `datasets/raw/`
     - Save cleaned dataset to `datasets/processed/`
     - Export charts to `outputs/`
     - Save models to `saved_models/`
   - Optional transformer baseline:

```bash
pip install -r notebooks/requirements-transformer.txt
```

2. **Start backend**

```bash
cd backend
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

3. **Start frontend**

```bash
cd frontend
npm install
npm run dev
```

Frontend expects the backend at `http://localhost:8000`.

