# ---------- Stage 1: Build React frontend ----------
FROM node:18 AS frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
COPY frontend/vite.config.js ./
RUN npm install
COPY frontend/ .
RUN npm run build

# ---------- Stage 2: Backend FastAPI + serve frontend ----------
FROM python:3.10-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Install backend deps
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ ./backend

# Copy frontend build into container
COPY --from=frontend /app/frontend/build ./frontend_build

EXPOSE 8080
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8080"]
