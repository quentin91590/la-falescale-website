import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PRIX_NUIT } from '../tarifs';

// Pages où la barre ferait doublon (ou gênerait la lecture)
const PAGES_SANS_BARRE = ['/reservation', '/contact'];

/**
 * Téléphone et tablette : barre fixe en bas de l'écran avec le prix et le bouton de réservation.
 * Sur ordinateur, le bouton Réserver est dans l'en-tête.
 */
const ReservationButton = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  if (PAGES_SANS_BARRE.includes(pathname) || pathname.startsWith('/livret-bienvenue-')) return null;

  return (
    <>
      {/* Espace réservé pour que la barre ne cache pas le bas du pied de page */}
      <div className="h-[76px] lg:hidden bg-warm-brown" aria-hidden="true" />
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-cream border-t border-warm-brown/15">
        <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-3">
          <p className="text-warm-brown leading-tight">
            <span className="block text-sm text-soft-green">{t('barreReservation.aPartirDe')}</span>
            <span className="text-lg font-semibold">{t('barreReservation.prix', { prix: PRIX_NUIT.basse })}</span>
          </p>
          <Link to="/reservation" className="btn btn-primaire">
            {t('barreReservation.bouton')}
          </Link>
        </div>
      </div>
    </>
  );
};

export default ReservationButton;
