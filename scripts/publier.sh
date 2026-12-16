#!/usr/bin/env bash
# Publie lafalescale.fr depuis Cloud Shell (Google Cloud).
#
# Service Cloud Run « la-falescale-g-te-yvoire » (créé par AI Studio, région us-west1),
# relié au domaine lafalescale.fr. Depuis le 16/12/2026 il n'a plus qu'un conteneur,
# « app-container » (le site Express + Vite) : le relais nginx d'AI Studio a été retiré.
# Ne plus publier depuis AI Studio : cela remettrait l'ancienne version.
# Si la nouvelle version ne démarre pas, Cloud Run garde l'ancienne en ligne.
#
# Usage, dans Cloud Shell, depuis le dossier du dépôt :
#   bash scripts/publier.sh
# Première fois seulement, pour enregistrer le lien privé du calendrier Airbnb :
#   AIRBNB_ICAL_URL='https://www.airbnb.com/calendar/ical/....ics?t=...' bash scripts/publier.sh
set -euo pipefail

PROJECT=gen-lang-client-0940394872
REGION=us-west1
SERVICE=la-falescale-g-te-yvoire
CONTAINER=app-container
REPO=lafalescale
TAG=$(git rev-parse --short HEAD)
IMAGE="$REGION-docker.pkg.dev/$PROJECT/$REPO/site:$TAG"

gcloud config set project "$PROJECT" >/dev/null 2>&1

if ! gcloud artifacts repositories describe "$REPO" --location="$REGION" >/dev/null 2>&1; then
  echo "== Création du dépôt d'images $REPO"
  gcloud artifacts repositories create "$REPO" --repository-format=docker \
    --location="$REGION" --description="Images du site lafalescale.fr"
fi
gcloud auth configure-docker "$REGION-docker.pkg.dev" --quiet >/dev/null 2>&1

echo "== Construction de l'image $IMAGE"
docker build -q -t "$IMAGE" .

echo "== Test de l'image avant publication"
docker rm -f lfs-test >/dev/null 2>&1 || true
docker run -d --name lfs-test -p 3999:3000 -e PORT=3000 "$IMAGE" >/dev/null
sleep 6
code=$(curl -s -o /dev/null -w '%{http_code}' http://localhost:3999/ || true)
docker logs lfs-test 2>&1 | tail -3
docker rm -f lfs-test >/dev/null
if [ "$code" != "200" ]; then
  echo "ÉCHEC : le site ne répond pas (HTTP $code). Rien n'a été publié."
  exit 1
fi
echo "OK : le site répond (HTTP 200)"

echo "== Construction et envoi de l'image par Cloud Build"
# (le moteur Docker de Cloud Shell ne peut pas joindre le registre d'images)
gcloud services enable cloudbuild.googleapis.com --quiet
gcloud builds submit --tag "$IMAGE" --quiet .

ENV_ARGS=()
if [ -n "${AIRBNB_ICAL_URL:-}" ]; then
  ENV_ARGS+=(--update-env-vars "AIRBNB_ICAL_URL=$AIRBNB_ICAL_URL")
fi

echo "== Publication sur Cloud Run ($SERVICE)"
gcloud run deploy "$SERVICE" --region "$REGION" --quiet \
  --container "$CONTAINER" --image "$IMAGE" --port 3000 "${ENV_ARGS[@]}"

echo "== Terminé : https://lafalescale.fr"
