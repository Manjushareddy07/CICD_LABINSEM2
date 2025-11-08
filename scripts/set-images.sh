#!/usr/bin/env bash
# Usage: ./scripts/set-images.sh <backend-image> <frontend-image>
BACKEND_IMG=$1
FRONTEND_IMG=$2
if [ -z "$BACKEND_IMG" ] || [ -z "$FRONTEND_IMG" ]; then
  echo "Usage: $0 <backend-image> <frontend-image>"
  exit 1
fi
sed -i "s|image: quiz-backend:local|image: ${BACKEND_IMG}|g" k8s/backend-deployment.yaml
sed -i "s|image: quiz-frontend:local|image: ${FRONTEND_IMG}|g" k8s/frontend-deployment.yaml
echo "Updated k8s manifests"
