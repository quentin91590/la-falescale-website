import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useSearchParams, useLocation, Link } from 'react-router-dom';
import { Star, ExternalLink, Map as MapIcon, Utensils, Waves, Landmark, Trees, Sailboat } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { iconeCategorie, iconeGite, CATEGORIES_CARTE } from '../components/marqueursCarte';
import Icone from '../components/Icone';
import { House, Phone } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import photoJardin from '../assets/Extérieurs (1).webp';
import GestesCarte from '../components/GestesCarte';
import L from 'leaflet';
import { SEO } from '../components/SEO';

// Types
type ActiviteSurPlace = {
  icon: string;
  title: string;
  description: string;
  disponibilite?: boolean;
  option?: boolean;
  category: string;
};
type POI = {
  id: number;
  nom: string;
  type: string;
  distance: string;
  description: string;
  rating?: number; // note sur 5, facultative
  coord?: { lat: number; lng: number };
  website?: string;
  phone?: string;
  hasItinerary?: boolean;
};
type Excursion = {
  titre: string;
  distance: string;
  image?: string;
  description: string;
};
type Filter = { id: string; label: string; icon: string; };

// Pictogramme de chaque catégorie, identique aux marqueurs de la carte
const PICTOS_CATEGORIES: Record<string, LucideIcon> = {
  all: MapIcon,
  restaurant: Utensils,
  detente: Waves,
  culture: Landmark,
  nature: Trees,
  activite: Sailboat,
};

function PastilleCategorie({ type, taille = 26 }: { type: string; taille?: number }) {
  const Picto = PICTOS_CATEGORIES[type] ?? MapIcon;
  const couleur = CATEGORIES_CARTE[type]?.couleur ?? '#a62c28';
  return (
    <span
      className="inline-flex items-center justify-center rounded-full flex-shrink-0 border-2 border-cream"
      style={{ width: taille, height: taille, background: couleur }}
      aria-hidden="true"
    >
      <Picto className="text-cream" style={{ width: taille * 0.55, height: taille * 0.55 }} strokeWidth={2.25} />
    </span>
  );
}

const LIEUX_VISIBLES = 6;
const GITE_COORDS: [number, number] = [46.368858, 6.329471];

// ----------- Composant FitBounds ----------- //
function FitBoundsIfNeeded({
  points,
  filterKey,
  mapReady,
  maxZoom = 16,
}: { points: [number, number][]; filterKey: string; mapReady: boolean; maxZoom?: number }) {
  const map = useMap();
  const lastFilter = useRef<string | null>(null);

  useEffect(() => {
    if (!mapReady || !map) return;
    // Seulement si le filtre change (pas au premier render)
    if (lastFilter.current !== null && lastFilter.current !== filterKey) {
      if (points.length > 1) {
        map.fitBounds(points, { padding: [60, 60], maxZoom: maxZoom });
      }
    }
    lastFilter.current = filterKey;
  }, [points, filterKey, map, mapReady, maxZoom]);

  return null;
}
// ----------- Bouton recentrer maison ----------- //
const CenterHomeButton = ({ zoom = 15 }: { zoom?: number }) => {
  const map = useMap();

  const handleCenter = () => {
    map.flyTo(GITE_COORDS, 13, { duration: 0.7 });
    setTimeout(() => {
      map.flyTo(GITE_COORDS, zoom, { duration: 1.1 });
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
      <House className="w-6 h-6 text-savoyard" aria-hidden="true" />
    </div>
  );
};

const Activites: React.FC = () => {
  const { t, i18n } = useTranslation();

  // -------- DATA i18n + types -------- //
  const actCategories = t('activitesPage.onSite.categories', { returnObjects: true }) as string[];
  const activitesSurPlace = t('activitesPage.onSite.list', { returnObjects: true }) as ActiviteSurPlace[];
  const poiFilters = t('activitesPage.poiSection.filters', { returnObjects: true }) as Filter[];
  const POI_COORDS: Record<number, { lat: number; lng: number }> = {
    1: { lat: 46.371251, lng: 6.326331 },
    2: { lat: 46.370524, lng: 6.325746 },
    3: { lat: 46.37028432969342, lng: 6.327514781448015 },
    4: { lat: 46.369728, lng: 6.330201 },
    5: { lat: 46.371194, lng: 6.324045 },
    6: { lat: 46.367960, lng: 6.340007 },
    7: { lat: 46.369786, lng: 6.326880 },
    8: { lat: 46.370522518279, lng: 6.327428365287104 },
    9: { lat: 46.37089357381346, lng: 6.324894360648332 },
    10: { lat: 46.367425, lng: 6.349314 },
    11: { lat: 46.370339, lng: 6.333573 },
    12: { lat: 46.349075, lng: 6.359872 },
    13: { lat: 46.369319, lng: 6.330434 },
    14: { lat: 46.370068, lng: 6.325923 },
    15: { lat: 46.369965, lng: 6.326567 },
    16: { lat: 46.362696, lng: 6.326119 },
    17: { lat: 46.362567, lng: 6.331547 },
    18: { lat: 46.380720, lng: 6.241010 },
    19: { lat: 46.394444, lng: 6.252222 },
    20: { lat: 46.4005, lng: 6.5908 },
    21: { lat: 46.368748, lng: 6.326588 },
    22: { lat: 46.370232, lng: 6.325725 },
  };
  
  const poiListI18n = t('activitesPage.poiList', { returnObjects: true }) as Omit<POI, 'coord'>[];
  const pointsInteret: POI[] = poiListI18n.map((p) => ({
    ...p,
    coord: POI_COORDS[p.id],
  }));  const excursions = t('activitesPage.excursionsSection.list', { returnObjects: true }) as Excursion[];

  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const poiParam = searchParams.get('poi');
  const [selectedActCat, setSelectedActCat] = useState<string>(categoryParam || actCategories[0]);
  const [selectedPOIFilter, setSelectedPOIFilter] = useState<string>(poiParam || 'all');
  const [mapReady, setMapReady] = useState(false);
  // Liste des lieux : 6 au départ, le reste sur demande
  const [tousLesLieux, setTousLesLieux] = useState(false);
  useEffect(() => { setTousLesLieux(false); }, [selectedPOIFilter]);
  const location = useLocation();
  
  useEffect(() => {
    if (location.hash === '#map-section') {
      const element = document.getElementById('map-section');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 500); // Small delay to ensure content is rendered
      }
    }
  }, [location.hash]);
  
  useEffect(() => {
    if (categoryParam) {
      setSelectedActCat(categoryParam);
    } else {
      setSelectedActCat(actCategories[0]);
    }
    if (poiParam) {
      setSelectedPOIFilter(poiParam);
    } else {
      setSelectedPOIFilter('all');
    }
  }, [i18n.language, categoryParam, poiParam]); // Ne dépend plus de actCategories
  // -------- Filtres dynamiques -------- //
  const filteredActs = selectedActCat === actCategories[0]
    ? activitesSurPlace
    : activitesSurPlace.filter((a: ActiviteSurPlace) => a.category === selectedActCat);

  const filteredPOI = selectedPOIFilter === 'all'
    ? pointsInteret
    : pointsInteret.filter((p: POI) => p.type === selectedPOIFilter);

  // Lieux triés du plus proche au plus loin du gîte
  const lieuxTries = [...filteredPOI].sort((a, b) => {
    if (!a.coord) return 1;
    if (!b.coord) return -1;
    const distA = L.latLng(GITE_COORDS[0], GITE_COORDS[1]).distanceTo(L.latLng(a.coord.lat, a.coord.lng));
    const distB = L.latLng(GITE_COORDS[0], GITE_COORDS[1]).distanceTo(L.latLng(b.coord.lat, b.coord.lng));
    return distA - distB;
  });

  const coordsList: [number, number][] = React.useMemo(() => [
    GITE_COORDS,
    ...filteredPOI
      .map((p: POI) => p.coord ? [p.coord.lat, p.coord.lng] as [number, number] : null)
      .filter((c): c is [number, number] => !!c)
  ], [filteredPOI]);

  return (
    <main className="pt-20">
      <SEO 
        title="Activités - La Falescale - Gîte à Yvoire"
        description="Découvrez les nombreuses activités à faire lors de votre séjour au gîte La Falescale : baignade, visites, restaurants, et excursions autour du Lac Léman."
      />
      {/* Header */}
      <section className="relative w-full h-[36vh] sm:h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={photoJardin}
            alt="Table dressée dans le jardin du gîte La Falescale à Yvoire"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 z-10">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-5 leading-tight text-cream texte-photo"
          >
            {t('activitesPage.header.title')}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl font-medium px-2 text-cream max-w-3xl texte-photo"
          >
            {t('activitesPage.header.subtitle')}
          </motion.p>
        </div>
      </section>


      {/* Activités sur place */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-latienne text-4xl text-warm-brown mb-4">
              {t('activitesPage.onSite.title')}
            </h2>
            <p className="text-soft-green text-lg max-w-2xl mx-auto">
              {t('activitesPage.onSite.subtitle')}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
            {actCategories.map((cat: string) => (
              <button
                key={cat}
                onClick={() => setSelectedActCat(cat)}
                className={`cursor-pointer min-h-[44px] px-4 py-2 rounded-md border font-medium transition-colors ${
                  selectedActCat === cat
                    ? 'bg-warm-brown border-warm-brown text-cream'
                    : 'bg-transparent border-warm-brown/20 text-warm-brown hover:border-warm-brown/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
            {filteredActs.map((a: ActiviteSurPlace, i: number) => {
              const content = (
                <div className="bg-cream p-4 sm:p-6 rounded-xl shadow-md sm:shadow-lg hover:shadow-xl transition-all duration-300 flex flex-row sm:flex-col items-start sm:items-stretch gap-4 sm:gap-0 h-full">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-savoyard/10 rounded-2xl flex items-center justify-center sm:mx-auto sm:mb-4 flex-shrink-0">
                    <Icone nom={a.icon} className="w-7 h-7 sm:w-8 sm:h-8 text-savoyard" />
                  </div>
                  <div className="flex-1 flex flex-col">
                  <h3 className="font-semibold text-warm-brown text-lg sm:text-xl mb-1 sm:mb-2 text-left sm:text-center">
                    {a.title}
                  </h3>
                  <div className="sm:min-h-[4rem] flex flex-col items-start sm:items-center justify-center mb-1 sm:mb-2">
                    {a.description && (
                      <p className="text-soft-green text-left sm:text-center text-sm leading-snug">{a.description}</p>
                    )}
                    { (a.title === 'Randonnée' || a.title === 'Hiking') && (
                      <a
                        href="https://www.alltrails.com/fr/explore?b_br_lat=46.34716116966035&b_br_lng=6.381883553082446&b_tl_lat=46.38103641554329&b_tl_lng=6.287947133239612"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block mt-1 text-left sm:text-center text-savoyard font-semibold underline underline-offset-2 text-sm"
                      >
                        {t('activitesPage.onSite.allTrails')}
                      </a>
                    )}
                    { (a.title === 'Vélos' || a.title === 'Bikes') && (
                      <div className="space-y-1 sm:space-y-3 mt-1 sm:mt-4">
                        <p className="text-xs text-soft-green text-left sm:text-center">
                          {t('activitesPage.onSite.bikeCaution')}
                        </p>
                        <a
                          href="https://www.komoot.com/fr-fr/discover/Lieu_s%C3%A9lectionn%C3%A9_sur_la_carte/@46.3655512,6.3324458/tours?sport=touringbicycle&max_distance=4820&pageNumber=1&openSendToDialog=true"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-left sm:text-center text-savoyard font-semibold underline underline-offset-2 text-sm"
                        >
                          {t('activitesPage.onSite.komoot')}
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="text-left sm:text-center mt-1 sm:mt-auto">
                    <span
                      className={`inline-block text-sm font-semibold ${
                        a.option
                          ? 'text-savoyard'
                          : a.disponibilite
                            ? 'text-soft-green'
                            : 'text-red-800'
                      }`}
                    >
                      {a.option
                        ? t('activitesPage.onSite.optionnel')
                        : a.disponibilite
                          ? t('activitesPage.onSite.compris')
                          : t('activitesPage.onSite.surDemande')}
                    </span>
                  </div>
                  </div>
                </div>
              );

              if (a.title === 'Baignade' || a.title === 'Swimming') {
                return (
                  <Link 
                    key={i} 
                    to="/activites?poi=detente#map-section" 
                    className="block"
                    onClick={() => {
                      setTimeout(() => {
                        const element = document.getElementById('map-section');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }, 100);
                    }}
                  >
                    {content}
                  </Link>
                );
              }
              return <div key={i}>{content}</div>;
            })}
          </div>
        </div>
      </section>

      {/* Points d'intérêt */}
      <section id="map-section" className="py-16 bg-soft-green/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-latienne text-4xl text-warm-brown mb-4">
              {t('activitesPage.poiSection.title')}
            </h2>
            <p className="text-soft-green text-lg">
              {t('activitesPage.poiSection.subtitle')}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
            {poiFilters.map((f: Filter) => (
              <button
                key={f.id}
                onClick={() => setSelectedPOIFilter(f.id)}
                className={`cursor-pointer min-h-[44px] flex items-center gap-2 px-4 py-2 rounded-md border transition-colors ${
                  selectedPOIFilter === f.id
                    ? 'bg-warm-brown border-warm-brown text-cream'
                    : 'bg-transparent border-warm-brown/20 text-warm-brown hover:border-warm-brown/50'
                }`}
              >
                <PastilleCategorie type={f.id} />
                <span className="font-medium">{f.label}</span>
              </button>
            ))}
          </div>
          {/* Carte OSM */}
          <div className="bg-cream rounded-2xl shadow-lg p-4 sm:p-8 mb-8 relative">
            <div className="rounded-xl overflow-hidden w-full h-[550px] z-10 relative">
              <MapContainer
                center={GITE_COORDS}
                zoom={15}
                style={{ width: "100%", height: "100%" }}
                scrollWheelZoom={false}
                className="rounded-xl"
                whenReady={() => setMapReady(true)}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                {/* Marqueurs POI */}
                {filteredPOI.map((p: POI) => (
                  <Marker
                    key={p.id}
                    position={p.coord ? [p.coord.lat, p.coord.lng] as [number, number] : GITE_COORDS}
                    icon={iconeCategorie(p.type)}
                    zIndexOffset={0}
                  >
<Popup>
  <div className="min-w-[180px] bg-cream/95 rounded-xl px-4 py-3 font-savoyard text-[15px] text-warm-brown shadow-lg">
    <div className="font-bold text-warm-brown mb-1">{p.nom}</div>
    <div className="text-savoyard text-xs mb-0.5">{p.distance}</div>
    <div className="text-soft-green text-sm mb-1">{p.description}</div>
    {p.rating != null && (
    <div className="flex items-center mb-1">
      {[...Array(5)].map((_, ii) => (
        <Star
          key={ii}
          className={`w-4 h-4 ${
            ii < Math.round(p.rating! >= 4.5 ? 5 : p.rating!)
              ? 'text-yellow-400 fill-current'
              : 'text-savoyard/30'
          }`}
        />
      ))}
      <span className="ml-2 text-savoyard font-medium">{p.rating}</span>
    </div>
    )}

    {/* Site web */}
    {p.website && (
      <a
        href={p.website}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-xs text-savoyard underline hover:text-warm-brown mb-1"
      >
        {t('activitesPage.poiSection.website')}
      </a>
    )}

    {/* Téléphone */}
    {p.phone && (
      <div className="text-xs text-savoyard mt-1 mb-1">
        <Phone className="inline w-3.5 h-3.5 mr-1 -mt-0.5" aria-hidden="true" /><a href={`tel:${p.phone}`} className="underline hover:text-warm-brown">{p.phone}</a>
      </div>
    )}

    {/* === Itinéraire juste après site & téléphone === */}
    {p.hasItinerary !== false && p.coord && (
      <a
        href={`https://www.google.com/maps/dir/?api=1&origin=130+Rue+des+Bouchets,+Yvoire&destination=${p.coord.lat},${p.coord.lng}&travelmode=${p.id === 12 ? "bicycling" : [18, 19].includes(p.id) ? "transit" : p.id === 20 ? "driving" : "walking"}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 text-savoyard hover:text-warm-brown font-medium text-xs mt-1 underline"
      >
        <ExternalLink className="w-4 h-4" />
        <span>{t('activitesPage.poiSection.gmapsItineraire')}</span>
      </a>
    )}
  </div>
</Popup>

                  </Marker>
                ))}

                {/* Marqueur maison */}
                <Marker
                  key={'maison-' + selectedPOIFilter}
                  position={GITE_COORDS}
                  icon={iconeGite}
                  zIndexOffset={1000}
                >
                  <Popup>
                    <div className="min-w-[170px] bg-cream/95 rounded-xl px-3 py-2 font-savoyard text-[14px] text-warm-brown shadow-lg">
                      <div className="font-bold text-warm-brown mb-0.5">{t('activitesPage.poiSection.popup.yourGiteTitle')}</div>
                      <div className="text-savoyard text-xs mb-1">{t('activitesPage.poiSection.popup.yourGiteHome')}</div>
                      <div className="text-soft-green text-xs mb-1 leading-snug">
                        {t('activitesPage.poiSection.popup.yourGiteDesc')}
                      </div>
                      <div className="flex flex-col gap-0.5 mt-1">
                        <a
                          href="/le-gite"
                          className="text-savoyard text-[12px] underline hover:text-warm-brown"
                        >
                          {t('activitesPage.poiSection.popup.seeGitePage')}
                        </a>
                        <div className="text-[12px] text-savoyard">
                          {t('activitesPage.poiSection.popup.call')}
                        </div>
                      </div>
                    </div>
                  </Popup>
                </Marker>
                {/* FitBounds et bouton recentrer */}
                <FitBoundsIfNeeded
                  points={coordsList}
                  filterKey={selectedPOIFilter}
                  mapReady={mapReady}
                  maxZoom={selectedPOIFilter === 'detente' ? 17 : 16}
                />
                <CenterHomeButton />
                <GestesCarte />
              </MapContainer>
            </div>
          </div>
          {/* Cartes POI en dessous */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lieuxTries.slice(0, tousLesLieux ? undefined : LIEUX_VISIBLES).map((p: POI) => (
              <div
                key={p.id}
                className="bg-cream p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-3 gap-3">
                  <div className="flex items-center gap-2">
                    <PastilleCategorie type={p.type} taille={28} />
                    <h3 className="font-semibold text-warm-brown text-lg">{p.nom}</h3>
                  </div>
                  <span className="text-sm text-savoyard font-medium bg-savoyard/10 px-2 py-1 rounded">
                    {p.distance}
                  </span>
                </div>
                {p.rating != null && (
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, ii) => (
                    <Star
                      key={ii}
                      className={`w-4 h-4 ${ii < Math.round(p.rating!) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-soft-green">{p.rating}</span>
                </div>
                )}
                <p className="text-soft-green text-sm mb-4">{p.description}</p>
                {/* Si restaurant (site web & téléphone) */}
                {p.type === 'restaurant' && (
                  <div className="mt-2 space-y-1">
                    {p.website && (
                      <a
                        href={p.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-sm text-savoyard underline hover:text-light-savoyard"
                      >
                        {t('activitesPage.poiSection.website')}
                      </a>
                    )}
                    {p.phone && (
                      <p className="text-sm text-soft-green">
                        <Phone className="inline w-3.5 h-3.5 mr-1 -mt-0.5" aria-hidden="true" /><a href={`tel:${p.phone}`} className="underline hover:text-savoyard">
                          {p.phone}
                        </a>
                      </p>
                    )}
                  </div>
                )}
                {/* Toujours afficher l’itinéraire en dernier */}
                {p.hasItinerary !== false && p.coord && (
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&origin=130+Rue+des+Bouchets,+Yvoire&destination=${p.coord.lat},${p.coord.lng}&travelmode=${p.id === 12 ? "bicycling" : [18, 19].includes(p.id) ? "transit" : p.id === 20 ? "driving" : "walking"}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-savoyard underline block mt-2"
                  >
                    {t('activitesPage.poiSection.gmapsItineraire')}
                  </a>
                )}
              </div>
            ))}
          </div>
          {lieuxTries.length > LIEUX_VISIBLES && (
            <div className="text-center mt-8">
              <button type="button" onClick={() => setTousLesLieux(!tousLesLieux)} className="btn btn-secondaire">
                {tousLesLieux
                  ? t('activitesPage.poiSection.voirMoins')
                  : t('activitesPage.poiSection.voirPlus', { n: lieuxTries.length - LIEUX_VISIBLES })}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Excursions recommandées */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-latienne text-4xl text-warm-brown mb-4">
              {t('activitesPage.excursionsSection.title')}
            </h2>
            <p className="text-soft-green text-lg">{t('activitesPage.excursionsSection.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {excursions.map((ex: Excursion, idx: number) => (
              <div
                key={idx}
                className="bg-cream rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                {ex.image && (
                  <img src={ex.image} alt={`Excursion recommandée au départ du gîte La Falescale : ${ex.titre}`} className="w-full h-48 object-cover" referrerPolicy="no-referrer" loading="lazy" />
                )}
                <div className="p-6">
                  <h3 className="font-semibold text-warm-brown text-xl mb-2">{ex.titre}</h3>
                  <p className="text-savoyard font-medium mb-3">{ex.distance}</p>
                  <p className="text-soft-green">{ex.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Activites;
