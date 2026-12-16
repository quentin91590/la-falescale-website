# La Falescale — site du gîte à Yvoire

Site en ligne : https://lafalescale.fr

## Ce qu'il y a dedans

- **Site** : React + TypeScript + Vite + Tailwind CSS, dans `src/`
  - pages dans `src/pages/`, textes français et anglais dans `src/i18n.ts`
  - **tarifs dans `src/tarifs.ts`** : le seul fichier à modifier pour changer les prix
    (tableau des tarifs, prix estimé des pages Réservation et Contact)
- **Serveur** : Express, dans `server.ts`
  - sert le site
  - `/api/calendar` : dates déjà réservées, lues dans le calendrier Airbnb (iCal)
- **Formulaire de contact et demandes de réservation** : envoyés par Web3Forms,
  directement depuis la page Contact (clé publique dans `src/pages/Contact.tsx`)

## Travailler en local

```bash
npm install
cp .env.example .env   # puis mettre le lien iCal Airbnb dans .env
npm run dev            # http://localhost:3000
npm run lint           # vérification TypeScript
npm run build && npm start   # version de production
```

## Mise en ligne

Hébergement : Google Cloud Run, projet « La Falescale » (`gen-lang-client-0940394872`),
service `la-falescale`, région `europe-west1` (Belgique), relié au domaine lafalescale.fr
(DNS chez GoDaddy).

- **Automatique** : chaque envoi sur la branche `main` déclenche Cloud Build
  (`cloudbuild.yaml`), qui construit l'image (`Dockerfile`) et publie le site.
  Si la nouvelle version ne démarre pas, l'ancienne reste en ligne.
- **À la main** (secours), dans Cloud Shell : `git pull && bash scripts/publier.sh`
- Le lien iCal Airbnb est enregistré dans le service Cloud Run (variable `AIRBNB_ICAL_URL`),
  jamais dans le code.

Le site a été créé avec Google AI Studio, puis repris ici en décembre 2026 :
**ne plus le publier depuis AI Studio.**
