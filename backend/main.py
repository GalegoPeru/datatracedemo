import os
from fastapi import FastAPI, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI(title="Datatrace WebApp")

# CORS for local/dev; tighten later
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health():
    return {"status": "ok"}

@app.post("/api/upload-sql")
async def upload_sql(file: UploadFile, analysis_type: str = Form(...)):
    # Minimal placeholder: save to /tmp and echo back
    os.makedirs("/tmp/uploads", exist_ok=True)
    save_path = os.path.join("/tmp/uploads", file.filename)
    with open(save_path, "wb") as f:
        f.write(await file.read())
    return {"received": file.filename, "analysis_type": analysis_type}

# Mount frontend build LAST so / serves index.html but /api/* keeps working
FRONTEND_DIR = os.path.join(os.path.dirname(__file__), "..", "frontend_build")
if os.path.isdir(FRONTEND_DIR):
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
