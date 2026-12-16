import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Snowflake, ThermometerSun, Coffee, Car, Map as MapIcon, Ticket } from 'lucide-react';
import { SEO } from '../components/SEO';

// --- ICONES ---
const iconMap = {
  Snowflake,
  ThermometerSun,
  Coffee,
  Car,
};

// --- LEAFLET ICONS ---
const homeIcon = L.divIcon({
  className: 'emoji-marker-home',
  html: `
    <div style="
      background: #fff;
      border-radius: 50%;
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.12);
      width: 44px; height: 44px;
      border: 3px solid #a32b2b;
    ">
      <span style="font-size: 2rem; line-height: 1;" title="Le gîte La Falescale">🏡</span>
    </div>
  `,
  iconSize: [44, 44],
  iconAnchor: [22, 44],
  popupAnchor: [0, -44]
});

const skiIcon = L.divIcon({
  className: 'emoji-marker-ski',
  html: `
    <div style="
      background: #fff;
      border-radius: 50%;
      padding: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.12);
      width: 36px; height: 36px;
      border: 2px solid #3b82f6;
    ">
      <span style="font-size: 1.5rem; line-height: 1;" title="Station de Ski">❄️</span>
    </div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36]
});

// ----------- Bouton recentrer maison ----------- //
const CenterHomeButton = ({ center, zoom = 10 }: { center: [number, number], zoom?: number }) => {
  const map = useMap();

  const handleCenter = () => {
    map.flyTo(center, 9, { duration: 0.7 });
    setTimeout(() => {
      map.flyTo(center, zoom, { duration: 1.1 });
    }, 650);
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: 18,
        right: 18,
        zIndex: 1000,
        background: 'rgba(255,255,255,0.92)',
        borderRadius: '100%',
        boxShadow: '0 1px 6px rgba(0,0,0,0.12)',
        width: 44,
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        border: '2px solid #a32b2b'
      }}
      title="Recentrer sur le gîte"
      aria-label="Recentrer sur le gîte"
      role="button"
      onClick={handleCenter}
    >
      <span style={{ fontSize: 28, lineHeight: 1 }}>🏡</span>
    </div>
  );
};

interface Resort {
  id: number;
  name: string;
  domain: string;
  time: string;
  desc: string;
  lat: number;
  lng: number;
  mapUrl: string;
  skipassUrl: string;
  skiresortUrl?: string;
}

interface LogisticsItem {
  icon: keyof typeof iconMap;
  title: string;
  desc: string;
}

const ResortPopupContent = ({ resort, t }: { resort: Resort, t: any }) => {
  return (
    <div className="min-w-[180px] bg-cream/95 rounded-xl px-4 py-3 font-savoyard text-[15px] text-warm-brown shadow-lg">
      <div className="font-bold text-warm-brown mb-1">{resort.name}</div>
      <div className="text-savoyard text-xs mb-0.5">{resort.domain}</div>
      <div className="text-soft-green text-sm mb-3">{resort.time} depuis Yvoire</div>
      
      <div className="flex flex-col gap-1">
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${resort.lat},${resort.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-xs text-savoyard underline hover:text-warm-brown"
        >
          {t('skiPage.resorts.itinerary')}
        </a>
        <a
          href={resort.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-xs text-savoyard underline hover:text-warm-brown"
        >
          {t('skiPage.resorts.pisteMap')}
        </a>
        <a
          href={resort.skipassUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-xs text-savoyard underline hover:text-warm-brown"
        >
          {t('skiPage.resorts.skipass')}
        </a>
      </div>
    </div>
  );
};

const Ski = () => {
  const { t } = useTranslation();
  const YVOIRE_COORDS: [number, number] = [46.370, 6.326];

  const resorts = t('skiPage.resorts.list', { returnObjects: true }) as Resort[];
  const logisticsItems = t('skiPage.logistics.items', { returnObjects: true }) as LogisticsItem[];

  return (
    <main className="pt-20">
      <SEO 
        title="Ski et Hiver - La Falescale - Gîte à Yvoire"
        description="Profitez des stations de ski des Alpes et du Jura à proximité d'Yvoire. Le gîte La Falescale est votre camp de base idéal pour les sports d'hiver."
      />
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/848599/pexels-photo-848599.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Skieur dévalant une piste enneigée dans les Alpes, accessible depuis Yvoire"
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
            {t('skiPage.header.title')}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-light px-2 text-cream max-w-3xl"
          >
            {t('skiPage.header.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Concept Section */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="font-playfair text-3xl font-bold text-warm-brown mb-6">
                {t('skiPage.concept.title')}
              </h2>
              <div className="space-y-4 text-soft-green leading-relaxed text-lg">
                <p>{t('skiPage.concept.p1')}</p>
                <p>{t('skiPage.concept.p2')}</p>
              </div>
            </div>
            <div className="animate-slide-up">
              <img
                src="https://images.pexels.com/photos/848618/pexels-photo-848618.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Paysage de montagne enneigé et liberté du ski"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-16 bg-soft-green/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-warm-brown mb-4">
              {t('skiPage.resorts.title')}
            </h2>
            <p className="text-soft-green text-lg max-w-2xl mx-auto">
              {t('skiPage.resorts.subtitle')}
            </p>
          </div>

          <div className="bg-cream rounded-2xl shadow-lg p-8 mb-8 relative">
            <div className="rounded-xl overflow-hidden w-full h-[550px] z-10 relative">
              <MapContainer
                center={YVOIRE_COORDS}
                zoom={10}
                scrollWheelZoom={false}
                className="h-full w-full"
              >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              <CenterHomeButton center={YVOIRE_COORDS} zoom={10} />

              {/* Marker Yvoire */}
              <Marker position={YVOIRE_COORDS} icon={homeIcon}>
                <Popup>
                  <div className="min-w-[180px] bg-cream/95 rounded-xl px-4 py-3 font-savoyard text-[15px] text-warm-brown shadow-lg">
                    <div className="font-bold text-warm-brown mb-1">La Falescale</div>
                    <div className="text-soft-green text-sm">Votre camp de base</div>
                  </div>
                </Popup>
              </Marker>

              {/* Markers Resorts */}
              {resorts.map((resort) => (
                <Marker key={resort.id} position={[resort.lat, resort.lng]} icon={skiIcon}>
                  <Popup>
                    <ResortPopupContent resort={resort} t={t} />
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Logistics Section (Tiles) */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-warm-brown mb-4">
              {t('skiPage.logistics.title')}
            </h2>
            <p className="text-soft-green text-lg max-w-2xl mx-auto">
              {t('skiPage.logistics.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {logisticsItems.map((item, index) => {
              const Icon = iconMap[item.icon] || Snowflake;
              return (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 bg-savoyard/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-savoyard" />
                  </div>
                  <h3 className="font-semibold text-warm-brown text-xl mb-3">
                    {item.title}
                  </h3>
                  <p className="text-soft-green text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Après-Ski Section */}
      <section className="py-16 bg-soft-green/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <img
                src="https://images.pexels.com/photos/3178786/pexels-photo-3178786.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Ambiance chaleureuse d'après-ski avec boisson chaude, idéale après une journée sur les pistes"
                className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-warm-brown mb-6">
                {t('skiPage.apresSki.title')}
              </h2>
              <p className="text-lg text-warm-brown/80 mb-6 leading-relaxed">
                {t('skiPage.apresSki.p1')}
              </p>
              <p className="text-lg text-warm-brown/80 leading-relaxed">
                {t('skiPage.apresSki.p2')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-warm-brown text-cream text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">
            {t('skiPage.cta.title')}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            {t('skiPage.cta.desc')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/reservation"
              className="bg-savoyard hover:bg-light-savoyard text-cream px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 w-full sm:w-auto"
            >
              {t('skiPage.cta.reserver')}
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-cream hover:bg-cream hover:text-warm-brown text-cream px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 w-full sm:w-auto"
            >
              {t('skiPage.cta.contact')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Ski;
