// Tarifs de La Falescale : SEUL endroit à modifier pour changer les prix.
// Utilisé par le tableau des tarifs (i18n.ts), la page Réservation et la page Contact.

/** Prix par nuit, en euros, pour 2 à 4 personnes. */
export const PRIX_NUIT = {
  haute: 160, // juillet-août
  moyenne: 120, // mai, juin, septembre
  basse: 100, // octobre à avril
};

/** Frais de ménage par séjour, en euros. */
export const FRAIS_MENAGE = 30;

/** Taxe de séjour, en euros par personne et par nuit. */
export const TAXE_SEJOUR = 2;

/** Prix de la nuit qui commence à cette date, selon la saison. */
export function prixPourNuit(date: Date): number {
  const mois = date.getMonth(); // 0 = janvier
  if (mois === 6 || mois === 7) return PRIX_NUIT.haute;
  if (mois === 4 || mois === 5 || mois === 8) return PRIX_NUIT.moyenne;
  return PRIX_NUIT.basse;
}

/** Total des nuits entre l'arrivée (incluse) et le départ (exclu). */
export function prixDesNuits(arrivee: Date, depart: Date): number {
  let total = 0;
  const jour = new Date(arrivee);
  while (jour < depart) {
    total += prixPourNuit(jour);
    jour.setDate(jour.getDate() + 1);
  }
  return total;
}
