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
    { path: '/reservation', labelKey: 'reserver' },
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
      <span className={langueActive === 'fr' ? 'text-savoyard' : 'text-warm-brown/70'}>FR</span>
      <span className="text-warm-brown/30 mx-1">|</span>
      <span className={langueActive === 'en' ? 'text-savoyard' : 'text-warm-brown/70'}>EN</span>
    </span>
  );
  const toggleLanguage = () => {
    i18n.changeLanguage(nextLang);
  };

  return (
    <header
      className={`
        fixed top-0 w-full z-50
        transition-shadow transition-[padding] duration-300
        bg-cream ${isScrolled ? 'shadow-lg backdrop-blur-md py-2' : 'py-4'}
      `}
    >
      <nav className="w-full px-4 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center w-full">
          {/* Logo à gauche */}
          <Link 
            to="/" 
            onClick={(e) => {
              setIsMenuOpen(false);
              handleLinkClick(e, '/');
            }} 
            className="flex items-center"
          >
            <img src={logoSite} alt="Logo La Falescale" className="h-12 sm:h-16 w-auto object-contain" />
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-8 mr-4 xl:mr-6">
            {navItems.map(({ path, labelKey }) => (
              <Link
                key={path}
                to={path}
                onClick={(e) => handleLinkClick(e, path)}
                className={
                  path === '/reservation'
                    ? `font-semibold whitespace-nowrap px-5 py-2 rounded-full transition-colors duration-200 ${
                        location.pathname === path
                          ? 'bg-dark-brown text-cream'
                          : 'bg-savoyard text-cream hover:bg-light-savoyard'
                      }`
                    : `relative font-medium transition-colors duration-200 hover:text-savoyard whitespace-nowrap ${
                        location.pathname === path ? 'text-savoyard' : 'text-warm-brown'
                      }`
                }
              >
                {t(labelKey)}
                {location.pathname === path && path !== '/reservation' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-savoyard rounded-full"></span>
                )}
              </Link>
            ))}
          </div>

          {/* BOUTONS DROITE (lang + hamburger mobile) */}
          <div className="flex items-center gap-2">
            {/* Langue switch */}
            <button
              onClick={toggleLanguage}
              className={`
                flex items-center justify-center px-3 py-2 
                bg-white rounded-lg shadow hover:bg-savoyard/10 
                border border-savoyard/30 transition
                flex-shrink-0 min-w-[44px] min-h-[44px]
              `}
              aria-label={ariaLabel}
            >
              {selecteurLangue}
            </button>
            {/* Hamburger mobile (lg:hidden) */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-savoyard/10 transition-colors"
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-warm-brown" />
              ) : (
                <Menu className="w-6 h-6 text-warm-brown" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-cream/95 backdrop-blur-md shadow-lg border-t border-savoyard/20 max-h-[calc(100vh-70px)] overflow-y-auto">
            <div className="px-4 py-6 space-y-4">
              {navItems.map(({ path, labelKey }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={(e) => {
                    setIsMenuOpen(false);
                    handleLinkClick(e, path);
                  }}
                  className={
                    path === '/reservation'
                      ? 'block text-center py-3 mt-2 rounded-full font-semibold bg-savoyard text-cream hover:bg-light-savoyard transition-colors'
                      : `block py-2 font-medium transition-colors duration-200 hover:text-savoyard ${
                          location.pathname === path ? 'text-savoyard' : 'text-warm-brown'
                        }`
                  }
                >
                  {t(labelKey)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
