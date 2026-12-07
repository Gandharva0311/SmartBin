from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="SmartBin API",
    description="Software-only smart waste management platform API",
    version="0.1.0",
)

# Development CORS. Restrict origins before production deployment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to SmartBin API"}

@app.get("/health")
async def health():
    return {"status": "ok", "project": "SmartBin"}
