# Quiz Builder - Fullstack (Kubernetes + Containers)

Contents:
- `backend/` - Node.js + Express API (uses MongoDB via MONGODB_URI)
- `frontend/` - React single-page app (calls backend)
- `k8s/` - Kubernetes manifests for backend, frontend, MongoDB, services, ingress (optional)
- `docker-compose.yml` - For local development (backend, frontend, mongodb)
- `Makefile` - convenience targets
- `scripts/` - helper scripts

How to use
----------

## Local dev with Docker Compose
1. Install Docker & Docker Compose.
2. From project root:
   ```
   docker-compose up --build
   ```
3. Frontend: http://localhost:3000
   Backend API: http://localhost:4000/api

## Build images and push (example tags)
```
docker build -t <yourrepo>/quiz-backend:latest ./backend
docker build -t <yourrepo>/quiz-frontend:latest ./frontend
# push to registry...
```

## Deploy to Kubernetes (example)
1. Edit `k8s/` manifests to set image paths (backend/frontend) or use `sed` to replace placeholders.
2. Apply:
   ```
   kubectl apply -f k8s/
   ```
3. Expose via LoadBalancer or configure Ingress.

Notes
- This is a starter template. The backend uses MongoDB (stateful) — for production consider managed DB.
- Secrets are stored as Kubernetes Secrets in base64 in `k8s/secret.yaml` (example). Replace with secure mechanism.
