import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Castle,
  Waves,
  Wifi,
  Car,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import heroImage1 from '../assets/Accueil_carrousel_maison.webp';
import heroImageSalon from '../assets/Salon (1).webp';
import heroImageChambre from '../assets/Chambre (1).webp';
import heroExterieurs from '../assets/Extérieurs (1).webp';
import { SEO } from '../components/SEO';

// --- ICONES ---
const iconMap = {
  Waves,
  Castle,
  Sparkles,
  Gamepad2,
  Wifi,
  Car,
};

interface Feature {
  icon: keyof typeof iconMap;
  text: string;
}
interface Activity {
  emoji: string;
  title: string;
  status?: 'compris' | 'optionnel';
}

const Home = () => {
  const { t } = useTranslation();

  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const swipeThreshold = 50;

  const heroImages = [
    heroImageSalon,
    heroImageChambre,
    heroImage1,
  ];

  const features = t('home.features', { returnObjects: true }) as Feature[];
  const activities = t('home.activities.items', { returnObjects: true }) as Activity[];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const deltaX = touchStartX.current - touchEndX.current;
    if (deltaX > swipeThreshold) nextSlide();
    else if (deltaX < -swipeThreshold) prevSlide();
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "La Falescale",
    "description": "Gîte de charme à Yvoire, Haute-Savoie, proche du Lac Léman.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Yvoire",
      "addressRegion": "Haute-Savoie",
      "addressCountry": "France"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "46.3700",
      "longitude": "6.3260"
    },
    "url": window.location.origin
  };

  return (
    <main className="pt-20">
      <SEO 
        title="La Falescale - Gîte à Yvoire"
        description="La Falescale : l'escale parfaite pour vos vacances à Yvoire (2-4 pers). Un gîte moderne et chaleureux à 100m des rives du lac Léman. Voir les disponibilités."
        jsonLd={jsonLd}
      />
      {/* Hero Section - IMAGE/CAROUSEL */}
      <section
        className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-300 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
            >
              <img
                src={image}
                alt={`Vue extérieure et intérieure du gîte La Falescale à Yvoire, Haute-Savoie - Image ${index + 1}`}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
              <div className="absolute inset-0 bg-black/30"></div>
            </div>
          ))}
        </div>
        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          aria-label="Image précédente"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-cream/20 hover:bg-cream/30 p-2 sm:p-3 rounded-full transition-colors z-20 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-cream" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Image suivante"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-cream/20 hover:bg-cream/30 p-2 sm:p-3 rounded-full transition-colors z-20 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-cream" />
        </button>
        {/* Slide indicators */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Aller à l'image ${index + 1}`}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors cursor-pointer ${index === currentSlide ? 'bg-cream' : 'bg-cream/50'
                }`}
            />
          ))}
        </div>
        
        {/* Texte + bouton superposés (Mobile + Desktop) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 z-10 pointer-events-none">
          <div className="pointer-events-auto flex flex-col items-center justify-center">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight text-cream"
            >
              {t('home.hero.title')}
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-4 md:mb-6 font-light px-2 text-cream"
            >
              {t('home.hero.subtitle')}
            </motion.p>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden sm:block text-lg opacity-90 px-2 max-w-2xl mx-auto text-cream"
            >
              {t('home.hero.desc')}
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link
                to="/reservation"
                className="mt-4 inline-flex items-center justify-center text-center
                 bg-savoyard hover:bg-light-savoyard text-cream
                 px-6 py-3 sm:px-8 sm:py-4 rounded-full
                 font-semibold text-lg
                 transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                {t('home.hero.button')}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10">
            {features.map((feature: Feature, index: number) => {
              const Icon = iconMap[feature.icon] || Waves;
              return (
                <motion.div
                  key={index}
                  initial={{ y: 40, scale: 0.85, opacity: 0 }}
                  whileInView={{ y: 0, scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 380, damping: 16 }}
                >
                  <motion.div
                    className="flex flex-col items-center text-center group cursor-default"
                    initial={{ rotate: 0, scale: 1 }}
                    animate={{ rotate: 0, scale: 1 }}
                    whileHover={{
                      scale: 1.12,
                      rotate: [0, 10, -10, 0],
                      transition: { duration: 0.36, type: "tween" },
                    }}
                  >
                    <div className="w-16 h-16 bg-savoyard/10 rounded-2xl flex items-center justify-center mb-3 shadow-md group-hover:shadow-lg transition-all duration-300">
                      <Icon className="w-9 h-9 text-savoyard" />
                    </div>
                    <p className="text-warm-brown font-semibold text-base sm:text-lg leading-snug mt-1">
                      {feature.text}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-warm-brown mb-4">
              {t('home.gallery.title')}
            </h2>
            <p className="text-soft-green text-lg max-w-2xl mx-auto">
              {t('home.gallery.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { src: heroImageSalon, alt: "Salon" },
              { src: heroImageChambre, alt: "Chambre" },
              { src: heroExterieurs, alt: "Extérieurs" }
            ].map((img, i) => (
              <div
                key={i}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full aspect-[3/2] object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/le-gite"
              className="inline-block bg-warm-brown hover:bg-dark-brown text-cream px-6 py-3 rounded-full font-medium transition-colors"
            >
              {t('home.gallery.button')}
            </Link>
          </div>
        </div>
      </section>

      {/* Activities Preview */}
      <section className="py-16 bg-soft-green/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-warm-brown mb-4">
              {t('home.activities.title')}
            </h2>
            <p className="text-soft-green text-lg max-w-2xl mx-auto">
              {t('home.activities.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.map((activity: Activity, index: number) => {
              const content = (
                <div
                  className="bg-cream p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center"
                >
                  <div className="text-4xl mb-3">{activity.emoji}</div>
                  <h3 className="font-semibold text-warm-brown mb-3">
                    {activity.title}
                  </h3>
                  {activity.status && (
                    <div className="flex flex-col items-center gap-2">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          activity.status === 'optionnel'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {activity.status === 'optionnel'
                          ? t('activitesPage.onSite.optionnel')
                          : t('activitesPage.onSite.compris')}
                      </span>
                      {(activity.title === 'Vélos' || activity.title === 'Vélo' || activity.title === 'Bikes') && (
                        <p className="text-xs text-soft-green mt-2">
                          {t('activitesPage.onSite.bikeCaution')}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );

              if (activity.title === 'Baignade' || activity.title === 'Swimming') {
                return (
                  <Link key={index} to="/activites?poi=detente#map-section">
                    {content}
                  </Link>
                );
              }

              return (
                <div key={index}>
                  {content}
                </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/activites"
              className="inline-block bg-savoyard hover:bg-light-savoyard text-cream px-6 py-3 rounded-full font-medium transition-colors"
            >
              {t('home.activities.button')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
