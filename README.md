# SmartBin – Smart Waste Management Platform

Software-only smart-city platform: bin discovery, simulated fill-level tracking,
collection management, complaints and AI waste classification.
**No hardware is used. All bin data is simulated demo data and is labelled as such.**

## Monorepo layout
| Folder | Purpose | Status |
|---|---|---|
| `frontend/website/` | React + Vite + Tailwind admin website | Phase 1 scaffold |
| `backend/app/` | FastAPI backend | Phase 1 scaffold |
| `mobile/app/` | React Native + Expo Android app | Phase 10 |
| `database/` | PostgreSQL/PostGIS, Alembic, seeds | Phase 3 |
| `ai/` | Waste-classification inference code | Phase 9 |
| `simulator/` | Python bin fill-level simulator | Phase 7 |
| `docs/` | Documentation, diagrams | ongoing |
| `tests/` | Backend / integration tests | ongoing |

## Quick start
```bash
# Backend (terminal 1)
cd backend
python3 -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                                   # Windows: copy .env.example .env
uvicorn app.main:app --reload --port 8000
# -> http://localhost:8000/docs

# Frontend (terminal 2)
cd frontend/website
npm install
cp .env.example .env
npm run dev
# -> http://localhost:5173
```
See `backend/README.md` and `frontend/website/README.md` for details and troubleshooting.
