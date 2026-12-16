#!/usr/bin/env bash
# Publication manuelle de lafalescale.fr, en secours de la publication automatique.
# À lancer dans Cloud Shell (Google Cloud), depuis le dossier du dépôt :
#   git pull && bash scripts/publier.sh
set -euo pipefail
gcloud config set project gen-lang-client-0940394872 >/dev/null 2>&1
gcloud builds submit --config cloudbuild.yaml .
echo "== Terminé : https://lafalescale.fr"
