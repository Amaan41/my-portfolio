# Multi-stage Dockerfile for Railway deployment

FROM node:18-alpine AS frontend-builder



# Build React frontend

WORKDIR /app/frontend

# Copy all frontend files first, including package.json, package-lock.json, and all source code

COPY frontend/ ./

# Now run the installation and build commands with all files present

RUN npm ci --legacy-peer-deps

RUN npm run build



# Python backend stage

FROM python:3.9-slim



# Set environment variables

ENV PYTHONDONTWRITEBYTECODE=1 \

PYTHONUNBUFFERED=1 \

PORT=8000



# Install system dependencies

RUN apt-get update && apt-get install -y \

build-essential \

curl \

&& rm -rf /var/lib/apt/lists/*



# Create and set working directory

WORKDIR /app



# Install Python dependencies

COPY backend/requirements.txt ./

RUN pip install --no-cache-dir -r requirements.txt



# Copy backend code

COPY backend/ ./



# Copy built frontend files

COPY --from=frontend-builder /app/frontend/build ./static



# Create non-root user

RUN useradd --create-home --shell /bin/bash appuser

USER appuser



# Expose port

EXPOSE $PORT



# Health check

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \

CMD curl -f http://localhost:$PORT/api/ || exit 1



# Start the application

CMD uvicorn server:app --host 0.0.0.0 --port $PORT

