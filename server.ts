// Serveur de lafalescale.fr : sert le site et le calendrier des disponibilités.
import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import ical from 'node-ical';
import { timingSafeEqual } from 'crypto';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const PRODUCTION = process.env.NODE_ENV === 'production';

// Le calendrier Airbnb est relu au plus toutes les 10 minutes.
const CACHE_CALENDRIER_MS = 10 * 60 * 1000;
let cacheCalendrier: { date: number; reservations: { start: string; end: string }[] } | null = null;

async function lireReservationsAirbnb() {
  if (cacheCalendrier && Date.now() - cacheCalendrier.date < CACHE_CALENDRIER_MS) {
    return cacheCalendrier.reservations;
  }
  const url = process.env.AIRBNB_ICAL_URL;
  if (!url) throw new Error("AIRBNB_ICAL_URL manquant : ajoutez le lien iCal Airbnb dans les variables d'environnement.");

  const evenements = await ical.async.fromURL(url);
  const reservations = Object.values(evenements)
    .filter((ev) => ev && ev.type === 'VEVENT')
    .map((ev) => {
      const e = ev as ical.VEvent;
      return { start: e.start.toISOString(), end: e.end.toISOString() };
    });
  cacheCalendrier = { date: Date.now(), reservations };
  return reservations;
}

// Compare deux clés sans révéler, par le temps de réponse, où elles diffèrent.
function memeCle(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

async function demarrer() {
  const app = express();

  // Dates déjà réservées (utilisées par les pages Réservation et Contact)
  app.get('/api/calendar', async (_req, res) => {
    try {
      res.json({ success: true, bookedDates: await lireReservationsAirbnb() });
    } catch (erreur) {
      console.error('Erreur calendrier :', erreur);
      res.status(500).json({ success: false, error: 'Error fetching calendar' });
    }
  });

  // Codes d'accès du livret d'accueil : donnés seulement avec la clé du lien envoyé aux voyageurs.
  // Ils restent dans les réglages du serveur, jamais dans le code public du site.
  app.get('/api/livret', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.set('X-Robots-Tag', 'noindex');
    const attendue = process.env.LIVRET_CLE;
    const cle = typeof req.query.cle === 'string' ? req.query.cle : '';
    if (!attendue || !memeCle(cle, attendue)) {
      return res.status(404).json({ success: false });
    }
    res.json({
      success: true,
      codeBoite: process.env.CODE_BOITE_CLES || null,
      wifiMotDePasse: process.env.WIFI_MOT_DE_PASSE || null,
    });
  });

  if (PRODUCTION) {
    const dossierSite = path.join(process.cwd(), 'dist');
    app.use(express.static(dossierSite));
    app.get('*', (_req, res) => res.sendFile(path.join(dossierSite, 'index.html')));
  } else {
    // En local : Vite sert le site avec rechargement automatique
    const { createServer } = await import('vite');
    const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Site en ligne sur http://localhost:${PORT}`);
  });
}

demarrer();
