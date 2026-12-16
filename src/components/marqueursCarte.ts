// Marqueurs des cartes du site (Activités, Accès, Ski, livret d'accueil).
// Pictogrammes tirés de la bibliothèque Lucide (licence ISC), comme le reste du site.
import L from 'leaflet';

const PICTOS: Record<string, string> = {
  "restaurant": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>",
  "detente": "<path d=\"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/>",
  "culture": "<path d=\"M10 18v-7\"/><path d=\"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>",
  "nature": "<path d=\"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z\"/><path d=\"M7 16v6\"/><path d=\"M13 19v3\"/><path d=\"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5\"/>",
  "activite": "<path d=\"M10 2v15\"/><path d=\"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z\"/><path d=\"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z\"/>",
  "gite": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
  "station": "<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/><path d=\"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19\"/>"
};

/** Couleur et pictogramme de chaque catégorie de lieux (mêmes que les filtres au-dessus de la carte). */
export const CATEGORIES_CARTE: Record<string, { couleur: string; picto: string }> = {
  // Couleurs de la charte : rouge savoyard pour tous les lieux, le pictogramme distingue la catégorie
  restaurant: { couleur: '#a62c28', picto: 'restaurant' },
  detente: { couleur: '#a62c28', picto: 'detente' },
  culture: { couleur: '#a62c28', picto: 'culture' },
  nature: { couleur: '#a62c28', picto: 'nature' },
  activite: { couleur: '#a62c28', picto: 'activite' },
};

const svg = (picto: string, couleur: string, epaisseur = 2.25) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${couleur}" stroke-width="${epaisseur}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PICTOS[picto] ?? ''}</svg>`;

// Goutte colorée, pointe en bas, pictogramme crème au centre
const goutte = (couleur: string, picto: string) =>
  L.divIcon({
    className: 'fal-marqueur',
    html: `<div class="fal-goutte" style="--fal-couleur:${couleur}">${svg(picto, '#fdf5e6')}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 41],
    popupAnchor: [0, -38],
  });

const cache: Record<string, L.DivIcon> = {};

/** Marqueur d'un lieu selon sa catégorie (restaurant, detente, culture, nature, activite). */
export function iconeCategorie(type: string): L.DivIcon {
  const cat = CATEGORIES_CARTE[type] ?? { couleur: '#a62c28', picto: 'culture' };
  return (cache[type] ??= goutte(cat.couleur, cat.picto));
}

/** Marqueur du gîte : pastille crème cerclée de rouge, maison au centre. */
export const iconeGite = L.divIcon({
  className: 'fal-marqueur',
  html: `<div class="fal-gite" title="La Falescale">${svg('gite', '#a62c28', 2.25)}</div>`,
  iconSize: [46, 46],
  iconAnchor: [23, 23],
  popupAnchor: [0, -26],
});

/** Marqueur d'une station de ski. */
export const iconeStation = goutte('#4e342e', 'station'); // brun de la charte
