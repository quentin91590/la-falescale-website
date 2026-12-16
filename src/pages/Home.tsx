import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from "framer-motion";
import {
  Gamepad2,
  Castle,
  Waves,
  Wifi,
  Car,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import heroImageSalon from '../assets/Salon (1).webp';
import heroImageChambre from '../assets/Chambre (1).webp';
import heroExterieurs from '../assets/Extérieurs (1).webp';
import heroLac from '../assets/Extérieurs (3).webp';
import photoHotes from '../assets/hosts.webp';
import { PRIX_NUIT } from '../tarifs';
import { SEO } from '../components/SEO';
import Icone from '../components/Icone';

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
  icone: string;
  title: string;
  status?: 'compris' | 'optionnel';
}

const Home = () => {
  const { t } = useTranslation();

  // Respecte le réglage « réduire les animations » du téléphone ou de l'ordinateur
  const reduireMouvement = useReducedMotion();

  const features = t('home.features', { returnObjects: true }) as Feature[];
  const activities = t('home.activities.items', { returnObjects: true }) as Activity[];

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
      {/* Bandeau d'accueil : la plage du gîte, avec un zoom très lent (seul effet fort de la page) */}
      <section className="relative w-full h-[68vh] sm:h-[75vh] overflow-hidden">
        <motion.img
          src={heroLac}
          alt={t('home.hero.alt')}
          className="absolute inset-0 w-full h-full object-cover object-center"
          initial={reduireMouvement ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 14, ease: 'easeOut' }}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/55"></div>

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
              className="text-sm sm:text-lg px-2 max-w-2xl mx-auto text-cream"
            >
              {t('home.hero.desc')}
            </motion.p>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-4 inline-block bg-cream/90 text-warm-brown font-semibold px-4 py-1.5 rounded-full text-sm sm:text-base"
            >
              {t('home.hero.priceFrom', { prix: PRIX_NUIT.basse })}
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
                <div key={index} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-savoyard/10 rounded-2xl flex items-center justify-center mb-3">
                    <Icon className="w-9 h-9 text-savoyard" aria-hidden="true" />
                  </div>
                  <p className="text-warm-brown font-semibold text-base sm:text-lg leading-snug mt-1">
                    {feature.text}
                  </p>
                </div>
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

      {/* Vos hôtes */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="flex flex-col sm:flex-row items-center gap-8 sm:gap-12">
            <img
              src={photoHotes}
              alt={t('home.hosts.alt')}
              className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover object-[center_30%] shadow-lg border-4 border-white flex-shrink-0"
              loading="lazy"
            />
            <div className="text-center sm:text-left">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-warm-brown mb-3">
                {t('home.hosts.title')}
              </h2>
              <p className="text-soft-green text-lg leading-relaxed mb-5">
                {t('home.hosts.text')}
              </p>
              <Link
                to="/contact"
                className="inline-block border-2 border-warm-brown/30 text-warm-brown hover:bg-warm-brown hover:text-cream px-6 py-2.5 rounded-full font-medium transition-colors"
              >
                {t('home.hosts.button')}
              </Link>
            </div>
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
                  <div className="w-14 h-14 bg-savoyard/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Icone nom={activity.icone} className="w-8 h-8 text-savoyard" />
                  </div>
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
