# SmartBin – software-only hackathon starter

A website-first starter for a city waste-bin discovery and management platform.

## Stack
- Frontend: React + Vite
- Styling: Tailwind CSS v4 + custom CSS
- Routing: React Router
- Icons: Lucide React
- Maps: React Leaflet + OpenStreetMap
- Backend starter: FastAPI
- Database (next phase): PostgreSQL + PostGIS

## Frontend setup
```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite.

## Backend setup
Python 3.11+ recommended.
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```
Backend health endpoint: http://127.0.0.1:8000/health
API docs: http://127.0.0.1:8000/docs

## Notes
- The bin records and map points are demo data, not verified public bins.
- The initial map center is a Bengaluru demo coordinate. Replace it with the chosen pilot city.
- The AI page is a UI placeholder. It does not claim to classify images yet; connect a real model/API in a later phase.
- Bin fill levels are simulated demo values, not sensor readings.
