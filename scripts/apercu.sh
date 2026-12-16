#!/usr/bin/env bash
# Publie la version en cours dans un aperçu, sans changer le site en ligne.
# À lancer dans Cloud Shell, depuis le dossier du dépôt, sur la branche à tester :
#   git fetch -q && git checkout ameliorations && git pull -q && bash scripts/apercu.sh
set -euo pipefail
gcloud config set project gen-lang-client-0940394872 >/dev/null 2>&1
gcloud builds submit --config cloudbuild-apercu.yaml .
echo "== Aperçu : https://apercu---la-falescale-548163543710.europe-west1.run.app"
