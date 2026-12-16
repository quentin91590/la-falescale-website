import { useEffect, useState } from 'react';
import { useMap } from 'react-leaflet';
import { useTranslation } from 'react-i18next';

/**
 * La carte ne « capture » plus le défilement de la page.
 * - Ordinateur : la molette fait défiler la page ; on zoome après un clic sur la carte
 *   (jusqu'à ce que la souris la quitte), avec Ctrl + molette, ou avec les boutons + / −.
 * - Téléphone : un doigt fait défiler la page, deux doigts déplacent et zooment la carte.
 * Un court message l'explique quand le geste ne zoome pas.
 */
export default function GestesCarte() {
  const map = useMap();
  const { t } = useTranslation();
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const conteneur = map.getContainer();
    const tactile = window.matchMedia('(pointer: coarse)').matches;
    let minuteur: number | undefined;
    const montrer = (texte: string) => {
      setMessage(texte);
      window.clearTimeout(minuteur);
      minuteur = window.setTimeout(() => setMessage(null), 1400);
    };

    map.scrollWheelZoom.disable();

    if (tactile) {
      // Un doigt : la page défile. Deux doigts : la carte bouge et zoome.
      map.dragging.disable();
      const toucher = (e: TouchEvent) => {
        if (e.touches.length === 1) montrer(t('carte.deuxDoigts'));
        else setMessage(null);
      };
      conteneur.addEventListener('touchmove', toucher, { passive: true });
      return () => {
        conteneur.removeEventListener('touchmove', toucher);
        window.clearTimeout(minuteur);
      };
    }

    const activer = () => {
      map.scrollWheelZoom.enable();
      setMessage(null);
    };
    const desactiver = () => map.scrollWheelZoom.disable();
    const molette = (e: WheelEvent) => {
      if (map.scrollWheelZoom.enabled()) return;
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        map.setZoom(map.getZoom() + (e.deltaY < 0 ? 1 : -1));
        return;
      }
      montrer(t('carte.cliquerPourZoomer'));
    };

    map.on('mousedown', activer);
    map.on('mouseout', desactiver);
    conteneur.addEventListener('wheel', molette, { passive: false });
    return () => {
      map.off('mousedown', activer);
      map.off('mouseout', desactiver);
      conteneur.removeEventListener('wheel', molette);
      window.clearTimeout(minuteur);
    };
  }, [map, t]);

  if (!message) return null;
  return (
    <div
      className="absolute inset-0 z-[500] flex items-center justify-center bg-warm-brown/50 pointer-events-none"
      aria-live="polite"
    >
      <p className="text-cream text-base sm:text-lg font-medium px-6 text-center">{message}</p>
    </div>
  );
}
