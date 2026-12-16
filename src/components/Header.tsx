import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import logoSite from '../assets/Logo site.png';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navItems = [
    { path: '/', labelKey: 'accueil' },
    { path: '/le-gite', labelKey: 'gite' },
    { path: '/activites', labelKey: 'activites' },
    { path: '/ski', labelKey: 'ski' },
    { path: '/acces', labelKey: 'acces' },
    { path: '/contact', labelKey: 'contact' },
  ];

  const nextLang = i18n.language === 'fr' ? 'en' : 'fr';
  const ariaLabel = nextLang === 'en'
    ? "Switch to English"
    : "Passer en français";

  // Sélecteur de langue en texte : la langue active est mise en avant
  const langueActive = i18n.language === 'en' ? 'en' : 'fr';
  const selecteurLangue = (
    <span className="text-sm font-semibold tracking-wide" aria-hidden="true">
      <span className={langueActive === 'fr' ? 'text-savoyard' : 'text-warm-brown/85'}>FR</span>
      <span className="text-warm-brown/40 mx-1.5">/</span>
      <span className={langueActive === 'en' ? 'text-savoyard' : 'text-warm-brown/85'}>EN</span>
    </span>
  );
  const toggleLanguage = () => {
    i18n.changeLanguage(nextLang);
  };

  const reservationActive = location.pathname === '/reservation';

  return (
    <header
      className={`
        fixed top-0 w-full z-50 bg-cream
        transition-[padding,border-color] duration-300 border-b
        ${isScrolled ? 'py-2 border-warm-brown/10' : 'py-4 border-transparent'}
      `}
    >
      <nav className="w-full px-4 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center w-full gap-6">
          {/* Logo à gauche */}
          <Link
            to="/"
            onClick={(e) => {
              setIsMenuOpen(false);
              handleLinkClick(e, '/');
            }}
            className="flex items-center flex-shrink-0"
          >
            <img src={logoSite} alt="Logo La Falescale" className="h-12 sm:h-16 w-auto object-contain" />
          </Link>

          {/* Navigation ordinateur : liens simples, la page active est soulignée */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-9">
            {navItems.map(({ path, labelKey }) => (
              <Link
                key={path}
                to={path}
                onClick={(e) => handleLinkClick(e, path)}
                aria-current={location.pathname === path ? 'page' : undefined}
                className={`relative py-1 font-medium whitespace-nowrap transition-colors duration-200 hover:text-savoyard ${
                  location.pathname === path ? 'text-savoyard' : 'text-warm-brown'
                }`}
              >
                {t(labelKey)}
                {location.pathname === path && (
                  <span className="absolute -bottom-0.5 left-0 w-full h-px bg-savoyard"></span>
                )}
              </Link>
            ))}
          </div>

          {/* À droite : langue, bouton Réserver (ordinateur), menu (téléphone) */}
          <div className="flex items-center gap-1 sm:gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center px-2 min-w-[44px] min-h-[44px] rounded-md hover:bg-warm-brown/5 transition-colors"
              aria-label={ariaLabel}
            >
              {selecteurLangue}
            </button>
            <Link
              to="/reservation"
              onClick={(e) => handleLinkClick(e, '/reservation')}
              aria-current={reservationActive ? 'page' : undefined}
              className={`hidden lg:inline-flex btn py-2.5 ${reservationActive ? 'bg-warm-brown text-cream' : 'btn-primaire'}`}
            >
              {t('reserver')}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md hover:bg-warm-brown/5 transition-colors"
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-warm-brown" />
              ) : (
                <Menu className="w-6 h-6 text-warm-brown" />
              )}
            </button>
          </div>
        </div>

        {/* Menu téléphone */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-cream border-t border-warm-brown/10 shadow-sm max-h-[calc(100vh-70px)] overflow-y-auto">
            <div className="px-4 sm:px-8 py-4">
              {navItems.map(({ path, labelKey }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={(e) => {
                    setIsMenuOpen(false);
                    handleLinkClick(e, path);
                  }}
                  className={`block py-3.5 text-lg font-medium border-b border-warm-brown/10 transition-colors hover:text-savoyard ${
                    location.pathname === path ? 'text-savoyard' : 'text-warm-brown'
                  }`}
                >
                  {t(labelKey)}
                </Link>
              ))}
              <Link
                to="/reservation"
                onClick={(e) => {
                  setIsMenuOpen(false);
                  handleLinkClick(e, '/reservation');
                }}
                className="btn btn-primaire w-full mt-5"
              >
                {t('reserver')}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
