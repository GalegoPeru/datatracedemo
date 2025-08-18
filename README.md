# Datatrace WebApp (React + FastAPI for Databricks Apps)

- Frontend: React (Vite) → built to `/build`, served by FastAPI.
- Backend: FastAPI on port 8080.
- Docker: multi-stage build (Node + Python).

## Local dev (optional)
- `cd frontend && npm install && npm run build`
- `cd .. && docker build -t datatrace-webapp .`
- `docker run -p 8080:8080 datatrace-webapp`
