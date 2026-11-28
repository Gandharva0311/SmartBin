# SmartBin Website (React + Vite + Tailwind)

## Setup & run
```bash
cd frontend/website
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev               # http://localhost:5173
npm run build             # production build -> dist/
```
Requires Node 18+ (Node 20+ recommended). The home page shows whether the backend is reachable.

## Troubleshooting
- "Backend unreachable" – start the backend; check `VITE_API_URL` in `.env` (restart `npm run dev` after editing).
- CORS error – add `http://localhost:5173` to backend `CORS_ORIGINS`.
- Tailwind classes not applying – confirm `src/index.css` is imported in `main.jsx` and `content` paths in `tailwind.config.js`.
- Install errors – delete `node_modules` and `package-lock.json`, rerun `npm install`.
