#!/usr/bin/env bash
set -euo pipefail

# Deploy USACO Arena (full native Python / C++17 / Java judge) to Google Cloud Run.
# Defaults target Cloud Run's Always Free Tier regions (us-west1, us-central1, or us-east1)
# with scale-to-zero (--min-instances=0).
#
# Usage:
#   PROJECT_ID=your-gcp-project-id ./scripts/deploy-cloudrun.sh
#   PROJECT_ID=your-gcp-project-id REGION=us-central1 SERVICE_NAME=usaco-arena ./scripts/deploy-cloudrun.sh

PROJECT_ID="${PROJECT_ID:-$(gcloud config get-value project 2>/dev/null || true)}"
REGION="${REGION:-us-west1}"
SERVICE_NAME="${SERVICE_NAME:-usaco-arena}"
MEMORY="${MEMORY:-1Gi}"
CPU="${CPU:-1}"
MAX_INSTANCES="${MAX_INSTANCES:-2}"

if [[ -z "${PROJECT_ID}" || "${PROJECT_ID}" == "(unset)" ]]; then
  echo "Error: Set PROJECT_ID or run 'gcloud config set project YOUR_PROJECT_ID' first." >&2
  exit 1
fi

echo "Deploying '${SERVICE_NAME}' to Cloud Run (project=${PROJECT_ID}, region=${REGION})..."

gcloud run deploy "${SERVICE_NAME}" \
  --project="${PROJECT_ID}" \
  --source=. \
  --region="${REGION}" \
  --platform=managed \
  --allow-unauthenticated \
  --port=8080 \
  --cpu="${CPU}" \
  --memory="${MEMORY}" \
  --min-instances=0 \
  --max-instances="${MAX_INSTANCES}" \
  --concurrency=10 \
  --timeout=120 \
  --cpu-throttling
