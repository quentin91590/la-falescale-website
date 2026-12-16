import { Link, useLocation } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Pages où le bouton ferait doublon (ou gênerait la lecture)
const PAGES_SANS_BOUTON = ['/reservation', '/contact'];

const ReservationButton = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  if (PAGES_SANS_BOUTON.includes(pathname) || pathname.startsWith('/livret-bienvenue-')) return null;

  return (
    <Link
      to="/reservation"
      className="lg:hidden fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-savoyard hover:bg-light-savoyard text-cream px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 z-40"
    >
      <Calendar className="w-5 h-5" />
      <span className="font-medium">{t('reserver')}</span>
    </Link>
  );
};

export default ReservationButton;
