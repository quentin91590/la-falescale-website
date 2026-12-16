import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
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
import AvisVoyageurs from '../components/AvisVoyageurs';

// --- ICONES ---
const iconMap = {
  MapPin,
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
      <section className="relative w-full h-[72svh] min-h-[480px] sm:h-[80vh] overflow-hidden">
        <motion.img
          src={heroLac}
          alt={t('home.hero.alt')}
          className="absolute inset-0 w-full h-full object-cover object-center"
          initial={reduireMouvement ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 14, ease: 'easeOut' }}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10"></div>

        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-16">
            <div className="max-w-2xl text-cream">
              <h1 className="font-latienne text-6xl sm:text-7xl lg:text-8xl leading-[0.95] mb-4">
                {t('home.hero.title')}
              </h1>
              <p className="text-xl sm:text-2xl leading-snug mb-8 text-cream/95">
                {t('home.hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
                <Link to="/reservation" className="btn btn-primaire text-lg px-7 py-4 self-start">
                  {t('home.hero.button')}
                </Link>
                <p className="hidden sm:block leading-tight">
                  <span className="block text-lg font-semibold">{t('home.hero.priceFrom', { prix: PRIX_NUIT.basse })}</span>
                  <span className="text-sm text-cream/85">{t('home.hero.guests')}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atouts : grandes icônes centrées */}
      <section className="pt-14 pb-2 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10">
            {features.map((feature: Feature, index: number) => {
              const Icon = iconMap[feature.icon] || MapPin;
              return (
                <div key={index} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-savoyard/10 rounded-2xl flex items-center justify-center mb-3 shadow-md">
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

      {/* Le gîte : titre à gauche, grande photo et deux plus petites */}
      <section className="pt-12 pb-16 lg:pt-14 lg:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8 lg:mb-10">
            <div className="max-w-xl">
              <h2 className="font-latienne text-4xl md:text-5xl text-warm-brown mb-3">
                {t('home.gallery.title')}
              </h2>
              <p className="text-soft-green text-lg leading-relaxed">
                {t('home.gallery.subtitle')}
              </p>
            </div>
            <Link to="/le-gite#photos" className="lien self-start lg:self-auto">
              {t('home.gallery.button')}
            </Link>
          </div>
          <Link to="/le-gite#photos" className="grid grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-3 sm:gap-4 lg:h-[560px]" aria-label={t('home.gallery.button')}>
            <img
              src={heroImageSalon}
              alt={t('home.gallery.altSalon')}
              className="col-span-2 lg:row-span-2 w-full h-full aspect-[3/2] lg:aspect-auto object-cover rounded-xl"
              loading="lazy"
            />
            <img
              src={heroImageChambre}
              alt={t('home.gallery.altChambre')}
              className="w-full h-full aspect-[4/3] lg:aspect-auto object-cover rounded-xl"
              loading="lazy"
            />
            <img
              src={heroExterieurs}
              alt={t('home.gallery.altJardin')}
              className="w-full h-full aspect-[4/3] lg:aspect-auto object-cover rounded-xl"
              loading="lazy"
            />
          </Link>
        </div>
      </section>

      {/* Vos hôtes */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
            <img
              src={photoHotes}
              alt={t('home.hosts.alt')}
              className="md:col-span-4 w-full max-w-[260px] md:max-w-none aspect-square rounded-xl object-cover object-[center_30%]"
              loading="lazy"
            />
            <div className="md:col-span-7 md:col-start-6">
              <h2 className="font-latienne text-4xl md:text-5xl text-warm-brown mb-4">
                {t('home.hosts.title')}
              </h2>
              <p className="text-soft-green text-lg leading-relaxed mb-6 max-w-xl">
                {t('home.hosts.text')}
              </p>
              <Link to="/contact" className="btn btn-secondaire">
                {t('home.hosts.button')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vrais avis Airbnb */}
      <AvisVoyageurs />

      {/* Activités : texte à gauche, liste à droite */}
      <section className="py-16 lg:py-24 bg-soft-green/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-latienne text-4xl md:text-5xl text-warm-brown mb-4">
                {t('home.activities.title')}
              </h2>
              <p className="text-soft-green text-lg leading-relaxed mb-6">
                {t('home.activities.subtitle')}
              </p>
              <Link to="/activites" className="btn btn-primaire hidden lg:inline-flex">
                {t('home.activities.button')}
              </Link>
            </div>
            <ul className="lg:col-span-7 border-t border-warm-brown/15">
              {activities.map((activity: Activity, index: number) => {
                const estVelo = activity.icone === 'velo';
                const ligne = (
                  <div className="flex items-center gap-4 py-5">
                    <Icone nom={activity.icone} className="w-7 h-7 text-savoyard flex-shrink-0" strokeWidth={1.6} />
                    <div className="flex-1">
                      <p className="text-lg font-semibold text-warm-brown">{activity.title}</p>
                      {estVelo && (
                        <p className="text-sm text-soft-green">{t('activitesPage.onSite.bikeCaution')}</p>
                      )}
                    </div>
                    {activity.status && (
                      <span className={`text-sm font-semibold ${activity.status === 'optionnel' ? 'text-savoyard' : 'text-soft-green'}`}>
                        {activity.status === 'optionnel'
                          ? t('activitesPage.onSite.optionnel')
                          : t('activitesPage.onSite.compris')}
                      </span>
                    )}
                  </div>
                );
                return (
                  <li key={index} className="border-b border-warm-brown/15">
                    {activity.icone === 'baignade' ? (
                      <Link to="/activites?poi=detente#map-section" className="block hover:bg-warm-brown/5 transition-colors">
                        {ligne}
                      </Link>
                    ) : ligne}
                  </li>
                );
              })}
            </ul>
            <Link to="/activites" className="btn btn-primaire lg:hidden self-start">
              {t('home.activities.button')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
