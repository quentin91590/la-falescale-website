# Marketing automatique de La Falescale

Les posts Instagram (et bientôt ceux de la fiche Google) sont préparés à l'avance dans ce dossier,
puis publiés tout seuls par GitHub Actions, chaque jour prévu à 18 h.

```
marketing/
  ligne-editoriale.md      ton, piliers, rythme, interdits
  connaissances/yvoire.md  les seuls faits autorisés dans les posts, avec leurs sources
  photos/                  photos utilisables (prises par vous)
  posts/AAAA-MM-JJ-sujet.json   un fichier par post : date, légende, hashtags, visuels
  visuels/<id>/01.jpg ...  images 1080 x 1350 générées à partir des posts
  outils/rendu.py          fabrique les visuels
  outils/verifier.py       contrôle les posts (longueurs, photos, interdits)
  outils/publier.py        publie (lancé par .github/workflows/publication-marketing.yml)
```

## Comment ça tourne

1. Chaque mois, une tâche planifiée de Claude écrit les posts du mois suivant, fabrique les visuels,
   vérifie tout et l'envoie sur la branche `main`. Vous recevez un résumé.
2. Chaque jour à 18 h 05 (heure de Paris), GitHub publie le post prévu ce jour-là.
   Un post déjà en ligne n'est jamais republié. Si un jour échoue, le post part le lendemain.
3. Chaque lundi, le jeton Instagram est renouvelé pour 60 jours.

Annuler un post : dans son fichier, remplacer `"statut": "planifie"` par `"statut": "annule"`.
Le mettre de côté : `"statut": "brouillon"`.

## Mise en route (une seule fois)

### 1. Compte Instagram professionnel
- Créer le compte `lafalescale` (ou similaire), puis Paramètres > Type de compte > Compte professionnel.
- Bio proposée : « Gîte 2-4 pers. aux portes d'Yvoire, à 100 m du Léman. Le village, le lac, nos balades.
  N° d'enregistrement : … » et le lien vers lafalescale.fr ou l'annonce Airbnb.

### 2. Application Meta et jeton
- Sur developers.facebook.com, créer une application de type « Business ».
- Ajouter le produit **Instagram**, puis « API setup with Instagram business login ».
- Ajouter votre compte Instagram et générer le jeton depuis le tableau de bord : il est valable 60 jours.
  Pour votre propre compte, l'application peut rester en mode développement.

### 3. Secrets GitHub (Settings > Secrets and variables > Actions)
- `IG_ACCESS_TOKEN` : le jeton Instagram.
- `GH_SECRETS_TOKEN` : un jeton GitHub « fine-grained » limité à ce dépôt, avec la permission
  « Secrets : Read and write ». Il sert uniquement à renouveler le jeton Instagram chaque semaine.
- Variable `LIEN_RESERVATION` (onglet Variables) : le lien du bouton « Réserver » de la fiche Google.

### 4. Essai
- Onglet Actions > Publication marketing > Run workflow, case « Simulation » cochée : le journal montre
  ce qui serait publié. Ensuite, la publication tourne seule chaque jour.

### 5. Fiche Google (plus tard)
- Demander l'accès aux API Google Business Profile (formulaire « Application for Basic API Access »,
  avec le numéro du projet Google Cloud). Google répond sous 14 jours environ.
- Une fois accepté : créer un client OAuth, récupérer un jeton de rafraîchissement, puis ajouter les
  secrets `GBP_CLIENT_ID`, `GBP_CLIENT_SECRET`, `GBP_REFRESH_TOKEN`, `GBP_ACCOUNT_ID`, `GBP_LOCATION_ID`.
  Les posts partiront alors aussi sur la fiche Google, sans la ligne anglaise.

### Conseil
Dans le déclencheur Cloud Build du site, ajouter le filtre « fichiers ignorés » `marketing/**` et
`.github/**` : les nouveaux posts ne relanceront plus la publication du site.

## Ajouter des photos ou des vidéos
- Déposer les photos dans le dossier Google Drive « La Falescale - Photos marketing » : la tâche
  mensuelle les reprend. Ou les ajouter directement dans `marketing/photos/` (JPEG, 2000 px suffisent).
- Uniquement vos photos, ou des photos libres de droits avec leur crédit.

## À la main
```bash
pip install jinja2 pillow playwright && python -m playwright install chromium
python marketing/outils/rendu.py         # visuels des posts nouveaux ou modifiés
python marketing/outils/verifier.py      # contrôle
SIMULATION=1 python marketing/outils/publier.py
```

Note : GitHub met en pause les tâches planifiées d'un dépôt public sans activité pendant 60 jours.
Les envois mensuels de posts suffisent à l'éviter.
