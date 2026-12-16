import { useState } from 'react';
import {
  Bed,
  Sofa,
  Tv,
  Wifi,
  Car,
  Utensils,
  Coffee,
  Waves,
  Flower2,
  WashingMachine,
  Sun,
  X,
  ZoomIn,
  ChevronDown
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import planGiteFr from '../assets/plan_gite_rotated.webp';
import planGiteEn from '../assets/plan_gite_rotated EN.webp';
import heroImageSalon from '../assets/Salon (1).webp';
import imageChambre from '../assets/Chambre (1).webp';
import imageSalleDeBain from '../assets/Salle de bain (1).webp';
import imageCuisine from '../assets/Cuisine (1).webp';
import imageCuisine2 from '../assets/Cuisine (2).webp';
import imageExterieur from '../assets/Extérieurs (1).webp';
import imageCouloir from '../assets/Couloir (1).webp';
import imageSalon2 from '../assets/Salon (2).webp';
import imageSalon3 from '../assets/Salon (3).webp';
import imageExterieur2 from '../assets/Extérieurs (2).webp';
import imageExterieurs3 from '../assets/Extérieurs (3).webp';
import { SEO } from '../components/SEO';

// --- INTERFACES ---
interface Equipement {
  icon: keyof typeof iconMap;
  title: string;
  description: string;
}
interface Photo {
  src: string;
  alt: string;
}

// --- ICONS ---
const iconMap = {
  Bed,
  Sofa,
  Tv,
  Wifi,
  Car,
  Utensils,
  Coffee,
  Waves,
  Flower2,
  WashingMachine,
  Sun,
};

const LeGite = () => {
  const { t, i18n } = useTranslation();
  const [isPlanOpen, setIsPlanOpen] = useState(false);
  const [isAmbianceExpanded, setIsAmbianceExpanded] = useState(false);

  const currentPlanImage = i18n.language.startsWith('en') ? planGiteEn : planGiteFr;

  // --- Données de traduction ---
  const equipementsInterieurs = t('leGite.interieurs.items', { returnObjects: true }) as Equipement[];
  const equipementsExterieurs = t('leGite.exterieurs.items', { returnObjects: true }) as Equipement[];

  const galerie = [
    { src: imageChambre, alt: "Chambre principale confortable au gîte La Falescale, Yvoire" },
    { src: heroImageSalon, alt: "Salon principal du gîte La Falescale à Yvoire avec décoration chaleureuse" },
    { src: imageSalon2, alt: "Espace salon secondaire" },
    { src: imageSalon3, alt: "Détails du salon" },
    { src: imageCuisine, alt: "Cuisine entièrement équipée du gîte La Falescale" },
    { src: imageCuisine2, alt: "Cuisine équipée, autre vue" },
    { src: imageSalleDeBain, alt: "Salle de bain moderne du gîte La Falescale" },
    { src: imageCouloir, alt: "Couloir du gîte" },
    { src: imageExterieur, alt: "Extérieur du gîte La Falescale" },
    { src: imageExterieur2, alt: "Espace extérieur et jardin du gîte La Falescale à Yvoire" },
    { src: imageExterieurs3, alt: "Jardin et vue extérieure" }
  ];

  return (
    <main className="pt-20">
      <SEO 
        title="Le gîte - La Falescale - Gîte à Yvoire"
        description="Découvrez l'intérieur et les équipements du gîte La Falescale à Yvoire. Un hébergement tout confort pour vos vacances en Haute-Savoie près du Lac Léman."
      />
      {/* Header */}
      <section className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImageSalon}
            alt="Intérieur chaleureux et décoration soignée du gîte La Falescale à Yvoire"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 z-10">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight text-cream"
          >
            {t('leGite.header.title')}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-light px-2 text-cream max-w-3xl"
          >
            {t('leGite.header.desc')}
          </motion.p>
        </div>
      </section>

      {/* Description du gîte */}
      {/* Ambiance Authentique */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
            <div className="animate-slide-in">
              <h2 className="font-playfair text-3xl font-bold text-warm-brown mb-6">
                {t('leGite.ambiance.title')}
              </h2>
              <div className="space-y-4 text-soft-green leading-relaxed text-left">
                <p dangerouslySetInnerHTML={{ __html: t('leGite.ambiance.p1') }}></p>
                <p dangerouslySetInnerHTML={{ __html: t('leGite.ambiance.p2') }}></p>
                
                <AnimatePresence>
                  {isAmbianceExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4 overflow-hidden"
                    >
                      <p dangerouslySetInnerHTML={{ __html: t('leGite.ambiance.p3') }}></p>
                      <p dangerouslySetInnerHTML={{ __html: t('leGite.ambiance.p4') }}></p>
                      <p dangerouslySetInnerHTML={{ __html: t('leGite.ambiance.p5') }}></p>
                      <p dangerouslySetInnerHTML={{ __html: t('leGite.ambiance.p6') }}></p>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div className="text-center pt-4">
                  <button
                    onClick={() => setIsAmbianceExpanded(!isAmbianceExpanded)}
                    className="inline-flex items-center text-warm-brown font-medium hover:text-savoyard transition-colors gap-2"
                  >
                    {isAmbianceExpanded ? t('leGite.ambiance.readLess') : t('leGite.ambiance.readMore')}
                    <motion.div
                      animate={{ rotate: isAmbianceExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </button>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Plan du gîte */}
      <section className="py-16 bg-soft-green/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-warm-brown mb-4">
              {t('leGite.plan.title')}
            </h2>
            <p className="text-soft-green text-lg">
              {t('leGite.plan.desc')}
            </p>
          </div>

          <div className="max-w-4xl mx-auto flex justify-center">
            <div 
              className="bg-cream p-4 rounded-2xl shadow-lg inline-block relative group cursor-pointer"
              onClick={() => setIsPlanOpen(true)}
            >
              <img
                src={currentPlanImage}
                alt="Plan du gîte La Falescale"
                className="w-auto h-auto max-h-[70vh] object-contain rounded-xl transition-all duration-300 group-hover:opacity-90"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 rounded-2xl">
                <div className="bg-white/80 text-warm-brown px-4 py-2 rounded-full flex items-center gap-2 font-medium shadow-md">
                  <ZoomIn size={20} />
                  <span>Cliquez pour zoomer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Zoom Plan */}
      <AnimatePresence>
        {isPlanOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => setIsPlanOpen(false)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-gray-300 z-50 bg-black/50 p-2 rounded-full transition-colors"
              onClick={() => setIsPlanOpen(false)}
            >
              <X size={32} />
            </button>
            <div 
              className="w-full h-full flex items-center justify-center p-4 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <TransformWrapper
                initialScale={1}
                minScale={0.5}
                maxScale={4}
                centerOnInit
              >
                <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full flex items-center justify-center">
                  <img 
                    src={currentPlanImage} 
                    alt="Plan du gîte La Falescale Zoom" 
                    className="max-w-full max-h-full object-contain cursor-grab active:cursor-grabbing rounded-xl"
                  />
                </TransformComponent>
              </TransformWrapper>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Équipements intérieurs */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-warm-brown mb-4">
              {t('leGite.interieurs.title')}
            </h2>
            <p className="text-soft-green text-lg">
              {t('leGite.interieurs.desc')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {equipementsInterieurs.map((equipement: Equipement, index: number) => {
              const Icon = iconMap[equipement.icon] || Bed;
              return (
                <div
                  key={index}
                  className="bg-cream p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-8 h-8 text-savoyard mx-auto mb-4" />
                  <h3 className="font-semibold text-warm-brown mb-2">
                    {equipement.title}
                  </h3>
                  <p className="text-soft-green text-sm">
                    {equipement.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Équipements extérieurs */}
      <section className="py-16 bg-savoyard/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-warm-brown mb-4">
              {t('leGite.exterieurs.title')}
            </h2>
            <p className="text-soft-green text-lg">
              {t('leGite.exterieurs.desc')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {equipementsExterieurs.map((equipement: Equipement, index: number) => {
              const Icon = iconMap[equipement.icon] || Waves;
              return (
                <div
                  key={index}
                  className="bg-cream p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-8 h-8 text-savoyard mx-auto mb-4" />
                  <h3 className="font-semibold text-warm-brown mb-2">
                    {equipement.title}
                  </h3>
                  <p className="text-soft-green text-sm">
                    {equipement.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Galerie photos */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-warm-brown mb-4">
              {t('leGite.galerie.title')}
            </h2>
            <p className="text-soft-green text-lg">
              {t('leGite.galerie.desc')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galerie.map((photo, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full aspect-[3/2] object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <span className="sr-only">{photo.alt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default LeGite;
