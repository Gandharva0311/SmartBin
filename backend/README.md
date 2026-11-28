# SmartBin Backend (FastAPI)

## Setup
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # Windows: copy .env.example .env
```
## Run
```bash
uvicorn app.main:app --reload --port 8000
```
- Swagger UI: http://localhost:8000/docs
- Health: http://localhost:8000/api/v1/health

## Test
```bash
pytest
```
## Troubleshooting
- `ModuleNotFoundError: app` – run commands from the `backend/` folder.
- `uvicorn: command not found` – activate the venv first.
- Port 8000 busy – use `--port 8001` and update `VITE_API_URL` in the frontend `.env`.
- CORS error in browser – add the frontend origin to `CORS_ORIGINS` in `.env`, restart.
- PowerShell blocks activation – `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
