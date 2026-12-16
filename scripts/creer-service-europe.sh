#!/usr/bin/env bash
# Création (une seule fois) du service Cloud Run « la-falescale » en Europe (Belgique).
# Usage dans Cloud Shell, depuis le dossier du dépôt :
#   AIRBNB_ICAL_URL='https://www.airbnb.com/calendar/ical/....ics?t=...' bash scripts/creer-service-europe.sh
set -euo pipefail

PROJECT=gen-lang-client-0940394872
REGION=europe-west1
SERVICE=la-falescale
REPO=lafalescale
: "${AIRBNB_ICAL_URL:?Indiquez le lien iCal Airbnb dans AIRBNB_ICAL_URL}"
IMAGE="$REGION-docker.pkg.dev/$PROJECT/$REPO/site:$(git rev-parse --short HEAD)"

gcloud config set project "$PROJECT" >/dev/null 2>&1
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com --quiet

if ! gcloud artifacts repositories describe "$REPO" --location="$REGION" >/dev/null 2>&1; then
  echo "== Création du dépôt d'images ($REGION)"
  gcloud artifacts repositories create "$REPO" --repository-format=docker \
    --location="$REGION" --description="Images du site lafalescale.fr"
fi

echo "== Construction de l'image par Cloud Build"
gcloud builds submit --tag "$IMAGE" --quiet . 2>&1 | tail -4

echo "== Création du service $SERVICE ($REGION)"
gcloud run deploy "$SERVICE" --image "$IMAGE" --region "$REGION" --quiet \
  --allow-unauthenticated --port 3000 --memory 512Mi --cpu 1 \
  --min-instances 0 --max-instances 3 \
  --set-env-vars "AIRBNB_ICAL_URL=$AIRBNB_ICAL_URL"

URL=$(gcloud run services describe "$SERVICE" --region "$REGION" --format='value(status.url)')
echo "== Test de $URL"
for page in / /reservation /contact /activites; do
  echo "$page : HTTP $(curl -s -o /dev/null -w '%{http_code}' "$URL$page")"
done
echo "calendrier : $(curl -s "$URL/api/calendar" | head -c 80)"
