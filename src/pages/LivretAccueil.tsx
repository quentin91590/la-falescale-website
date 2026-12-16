import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { useTranslation, Trans } from 'react-i18next';
import {
  Wifi,
  Copy,
  Check,
  Coffee,
  Tv,
  Gamepad2,
  ListChecks,
  Trash2,
  Phone,
  HeartHandshake,
  MapPin,
  Car,
  ShieldCheck,
  ShoppingBag,
  Camera,
  Key,
  Footprints,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import type { LatLngTuple } from "leaflet";
import { Link } from "react-router-dom";

import arrivee1 from '../assets/Arrivée 1.webp';
import arrivee2 from '../assets/Arrivée 2.webp';
import arrivee3 from '../assets/Arrivée 3.webp';
import cheminement1 from '../assets/Cheminement 1.webp';
import cheminement2 from '../assets/Cheminement 2.webp';
import cheminement3 from '../assets/Cheminement 3.webp';
import cheminement4 from '../assets/Cheminement 4.webp';
import parking from '../assets/Parking.webp';
import boiteCles from '../assets/Boîte a clés.webp';
import poubelle1 from '../assets/Poubelle 1.webp';
import poubelle2 from '../assets/Poubelle 2.webp';
import poubelle3 from '../assets/Poubelle 3.webp';

const GITE_COORDS: LatLngTuple = [46.368858, 6.329471];

const homeIcon = L.divIcon({
  className: "emoji-marker-home",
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
  popupAnchor: [0, -44],
});

function RecenterButton({
  coords,
  zoom = 16,
  zoomOut = 13,
}: { coords: LatLngTuple; zoom?: number; zoomOut?: number }) {
  const map = useMap();

  const handleClick = () => {
    map.flyTo(coords, zoomOut, { duration: 0.7 });
    setTimeout(() => {
      map.flyTo(coords, zoom, { duration: 1.1 });
    }, 700);
  };

  return (
    <button
      aria-label="Recentrer sur la maison"
      onClick={handleClick}
      style={{
        position: "absolute",
        top: 18,
        right: 18,
        zIndex: 1000,
        background: "#fff",
        borderRadius: "50%",
        width: 48,
        height: 48,
        border: "3px solid #a32b2b",
        boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "box-shadow 0.2s",
      }}
      className="hover:shadow-xl"
    >
      <span style={{ fontSize: "2rem", lineHeight: 1 }}>🏡</span>
    </button>
  );
}

const ImageCarousel = ({ images, altPrefix }: { images: string[], altPrefix: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      next();
    } else if (isRightSwipe) {
      prev();
    }
  };

  const prev = () => setCurrentIndex((idx) => idx === 0 ? images.length - 1 : idx - 1);
  const next = () => setCurrentIndex((idx) => idx === images.length - 1 ? 0 : idx + 1);

  if (!images || images.length === 0) return null;
  if (images.length === 1) {
    return (
      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-cream shadow-sm border border-savoyard/10 relative">
        <img src={images[0]} alt={altPrefix} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div 
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden group bg-cream shadow-sm border border-savoyard/10"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <img src={images[currentIndex]} alt={`${altPrefix} ${currentIndex + 1}`} className="w-full h-full object-cover transition-opacity duration-300" />
      
      <button 
        onClick={prev} 
        aria-label="Précédent"
        className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black/20 to-transparent flex items-center justify-start pl-2 sm:pl-3 text-white opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft className="w-8 h-8 drop-shadow-md" />
      </button>
      
      <button 
        onClick={next} 
        aria-label="Suivant"
        className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black/20 to-transparent flex items-center justify-end pr-2 sm:pr-3 text-white opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight className="w-8 h-8 drop-shadow-md" />
      </button>
      
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/20 p-1.5 rounded-full backdrop-blur-sm">
        {images.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setCurrentIndex(i)}
            aria-label={`Aller à l'image ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${i === currentIndex ? 'bg-white' : 'bg-white/50 hover:bg-white/80'}`} 
          />
        ))}
      </div>
    </div>
  );
}

type CodesAcces = { codeBoite: string | null; wifiMotDePasse: string | null };

const LivretAccueil = ({ cle }: { cle: string }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  // Codes demandés au serveur avec la clé du lien (null tant que la réponse n'est pas arrivée)
  const [acces, setAcces] = useState<CodesAcces | null>(null);

  useEffect(() => {
    const aucun: CodesAcces = { codeBoite: null, wifiMotDePasse: null };
    fetch(`/api/livret?cle=${encodeURIComponent(cle)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setAcces(d && d.success ? d : aucun))
      .catch(() => setAcces(aucun));
  }, [cle]);

  const wifiPassword = acces?.wifiMotDePasse ?? '';
  const afficherCode = (valeur: string | null | undefined, cleTexte: string) =>
    valeur ?? (acces ? t(cleTexte) : '…');

  const handleCopy = () => {
    if (!wifiPassword) return;
    navigator.clipboard.writeText(wifiPassword);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="pt-24 pb-16 min-h-screen bg-cream">
      <SEO 
        title={t('livret.meta.title')}
        description={t('livret.meta.desc')}
        noindex={true}
      />

      <div className="container mx-auto px-4 max-w-3xl">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="w-16 h-16 bg-savoyard/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <HeartHandshake className="w-8 h-8 text-savoyard" />
          </div>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-warm-brown mb-3">
            {t('livret.welcome.title')}
          </h1>
          <p className="text-soft-green text-lg">
            {t('livret.welcome.text')}
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Section Localisation avec carte */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-savoyard/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-savoyard w-6 h-6" />
              <h2 className="font-playfair text-2xl font-semibold text-warm-brown">{t('livret.localisation.title')}</h2>
            </div>
            <p className="text-sm text-soft-green mb-4">{t('livret.localisation.desc')}</p>
            <div className="bg-cream/95 rounded-xl p-4 font-savoyard text-[14px] text-warm-brown shadow-lg mb-6">
              <div className="rounded-xl overflow-hidden w-full h-[300px] relative">
                <MapContainer
                  center={GITE_COORDS}
                  zoom={16}
                  style={{ width: "100%", height: "100%" }}
                  scrollWheelZoom={true}
                  className="rounded-xl"
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <Marker position={GITE_COORDS} icon={homeIcon} zIndexOffset={1000}>
                    <Popup>
                      <div
                        className="min-w-[170px] bg-cream/95 rounded-xl px-3 py-2 font-savoyard text-[14px] text-warm-brown shadow-lg"
                        style={{ paddingRight: "2.5rem" }}
                      >
                        <div className="font-bold text-warm-brown mb-0.5">
                          {t("livret.localisation.popup.title")}
                        </div>
                        <div className="text-savoyard text-xs mb-1">
                          {t("livret.localisation.popup.home")}
                        </div>
                        <div
                          className="text-soft-green text-xs mb-1 leading-snug"
                          style={{ whiteSpace: "pre-line" }}
                        >
                          {t("livret.localisation.popup.desc")}
                        </div>
                        <div className="flex flex-col gap-0.5 mt-1">
                          <Link
                            to="/le-gite"
                            className="text-savoyard text-[12px] underline hover:text-warm-brown"
                          >
                            {t("livret.localisation.popup.seeGite")}
                          </Link>
                          <div className="text-[12px] text-savoyard">
                            {t("livret.localisation.popup.phone")}
                          </div>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                  <RecenterButton coords={GITE_COORDS} />
                </MapContainer>
              </div>
              <div className="text-center mt-6">
                <button
                  onClick={() => {
                    window.open(
                      "https://www.google.com/maps/dir/?api=1&destination=46.368858,6.329471&travelmode=driving",
                      "_blank"
                    );
                  }}
                  className="bg-savoyard text-cream px-6 py-3 rounded-full font-medium hover:bg-light-savoyard transition-colors text-sm"
                >
                  {t("livret.localisation.openGmaps")}
                </button>
              </div>
            </div>
          </motion.section>

          {/* Section Arrivée & Stationnement */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-savoyard/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <Car className="text-savoyard w-6 h-6" />
              <h2 className="font-playfair text-2xl font-semibold text-warm-brown">{t('livret.arrivee.title')}</h2>
            </div>
            
            <div className="space-y-6 text-soft-green">
              <div>
                <h3 className="font-semibold text-warm-brown mb-2">{t('livret.arrivee.generalTitle', 'Arrivée')}</h3>
                <p className="text-sm mb-3">{t('livret.arrivee.generalDesc', 'Bienvenue au gîte La Falescale.')}</p>
                <ImageCarousel images={[arrivee1, arrivee2, arrivee3]} altPrefix="Arrivée" />
              </div>

              <div>
                <h3 className="font-semibold text-warm-brown mb-2">{t('livret.arrivee.parkingTitle')}</h3>
                <p className="text-sm mb-3">{t('livret.arrivee.parkingDesc')}</p>
                <ImageCarousel images={[parking]} altPrefix="Parking" />
              </div>

              <div>
                <h3 className="font-semibold text-warm-brown mb-2">{t('livret.arrivee.guideTitle')}</h3>
                <p className="text-sm mb-3">{t('livret.arrivee.guideDesc')}</p>
                <ImageCarousel images={[cheminement1, cheminement2, cheminement3, cheminement4]} altPrefix="Cheminement" />
              </div>

              <div>
                <h3 className="font-semibold text-warm-brown mb-2">{t('livret.arrivee.keyTitle')}</h3>
                <p className="text-sm mb-1">{t('livret.arrivee.keyDesc')}</p>
                <p className="text-sm mb-3">
                  {t('livret.arrivee.keyCodeLabel')}{' '}
                  <strong className="font-mono text-warm-brown">{afficherCode(acces?.codeBoite, 'livret.arrivee.codeSurDemande')}</strong>
                </p>
                <ImageCarousel images={[boiteCles]} altPrefix="Boîte à clés" />
              </div>
            </div>
          </motion.section>

          {/* Section Wi-Fi */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-savoyard/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <Wifi className="text-savoyard w-6 h-6" />
              <h2 className="font-playfair text-2xl font-semibold text-warm-brown">{t('livret.wifi.title')}</h2>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-soft-green mb-1">{t('livret.wifi.ssidLabel')}</p>
                <p className="font-medium text-warm-brown">LaFalescale_Guest</p>
              </div>
              <div>
                <p className="text-sm text-soft-green mb-1">{t('livret.wifi.passwordLabel')}</p>
                <div className="flex items-center gap-3">
                  <code className="bg-cream px-3 py-2 rounded-lg text-warm-brown font-mono font-medium flex-1">
                    {afficherCode(acces?.wifiMotDePasse, 'livret.wifi.surDemande')}
                  </code>
                  <button
                    onClick={handleCopy}
                    disabled={!wifiPassword}
                    className="bg-savoyard hover:bg-light-savoyard text-cream p-2 rounded-lg transition-colors flex items-center justify-center min-w-[40px]"
                    title={t('livret.wifi.copyTitle')}
                  >
                    {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Sécurité */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-savoyard/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="text-savoyard w-6 h-6" />
              <h2 className="font-playfair text-2xl font-semibold text-warm-brown">{t('livret.securite.title')}</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-cream p-4 rounded-xl">
                <h3 className="font-semibold text-warm-brown mb-1">{t('livret.securite.electriciteTitle')}</h3>
                <p className="text-sm text-soft-green">{t('livret.securite.electriciteDesc')}</p>
              </div>
              <div className="bg-cream p-4 rounded-xl">
                <h3 className="font-semibold text-warm-brown mb-1">{t('livret.securite.incendieTitle')}</h3>
                <p className="text-sm text-soft-green">{t('livret.securite.incendieDesc')}</p>
              </div>
              <div className="bg-cream p-4 rounded-xl">
                <h3 className="font-semibold text-warm-brown mb-1">{t('livret.securite.trousseSecoursTitle')}</h3>
                <p className="text-sm text-soft-green">{t('livret.securite.trousseSecoursDesc')}</p>
              </div>
            </div>
          </motion.section>

          {/* Instructions importantes */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-savoyard/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <ListChecks className="text-savoyard w-6 h-6" />
              <h2 className="font-playfair text-2xl font-semibold text-warm-brown">{t('livret.instructions.title')}</h2>
            </div>
            
            <div className="space-y-4 text-soft-green">
              <div>
                <h3 className="font-semibold text-warm-brown mb-1">{t('livret.instructions.departTitle')}</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li dangerouslySetInnerHTML={{ __html: t('livret.instructions.depart1') }}></li>
                  <li dangerouslySetInnerHTML={{ __html: t('livret.instructions.depart2') }}></li>
                  <li dangerouslySetInnerHTML={{ __html: t('livret.instructions.depart3') }}></li>
                  <li dangerouslySetInnerHTML={{ __html: t('livret.instructions.depart4') }}></li>
                  <li dangerouslySetInnerHTML={{ __html: t('livret.instructions.depart5') }}></li>
                  <li dangerouslySetInnerHTML={{ __html: t('livret.instructions.depart6') }}></li>
                </ul>
              </div>

              <div className="pt-2 border-t border-cream">
                <div className="flex items-center gap-2 mb-1">
                  <Trash2 className="w-4 h-4 text-savoyard" />
                  <h3 className="font-semibold text-warm-brown">{t('livret.instructions.poubellesTitle')}</h3>
                </div>
                <p className="mb-3">
                  {t('livret.instructions.poubellesText')}
                </p>
                <div className="mb-4">
                  <ImageCarousel images={[poubelle1, poubelle2, poubelle3]} altPrefix="Poubelles" />
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&origin=130+Rue+des+Bouchets,+74140+Yvoire&destination=46.368906,6.328321&travelmode=walking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-warm-brown hover:bg-dark-brown text-cream px-4 py-2 rounded-full font-medium transition-colors text-sm shadow-sm"
                >
                  📍 {t('livret.instructions.poubellesBtn')}
                </a>
              </div>
            </div>
          </motion.section>

          {/* Commerces de nécessité */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-savoyard/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <ShoppingBag className="text-savoyard w-6 h-6" />
              <h2 className="font-playfair text-2xl font-semibold text-warm-brown">{t('livret.commerces.title')}</h2>
            </div>
            
            <div className="bg-cream p-4 rounded-xl flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-warm-brown mb-1">{t('livret.commerces.boulangerieTitle')}</h3>
                <p className="text-sm text-soft-green whitespace-pre-line mb-3">{t('livret.commerces.boulangerieDesc')}</p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&origin=130+Rue+des+Bouchets,+74140+Yvoire&destination=54+Rue+des+Terroz,+74140+Yvoire&travelmode=walking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-warm-brown text-cream px-4 py-2 rounded-full text-xs font-medium hover:bg-dark-brown transition-colors"
                >
                  📍 Itinéraire à pied
                </a>
              </div>
              <div className="flex-1 bg-white/60 p-3 rounded-lg">
                <h4 className="font-semibold text-warm-brown text-sm mb-2">{t('livret.horaires.title')}</h4>
                <ul className="text-xs text-soft-green space-y-1">
                  {(t('livret.horaires.days', { returnObjects: true }) as string[]).map((day, idx) => {
                    const labels = t('livret.horaires.labels', { returnObjects: true }) as string[];
                    return (
                      <li key={idx} className="flex justify-between">
                        <span className="capitalize">{labels[idx]}</span>
                        <span className="font-medium">{day}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Équipements */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-savoyard/10"
          >
            <h2 className="font-playfair text-2xl font-semibold text-warm-brown mb-4">{t('livret.equipements.title')}</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-cream p-4 rounded-xl text-center">
                <Coffee className="w-8 h-8 text-savoyard mx-auto mb-2" />
                <h3 className="font-semibold text-warm-brown mb-1">{t('livret.equipements.cafe.title')}</h3>
                <p className="text-sm text-soft-green">{t('livret.equipements.cafe.text')}</p>
              </div>
              <div className="bg-cream p-4 rounded-xl text-center">
                <Tv className="w-8 h-8 text-savoyard mx-auto mb-2" />
                <h3 className="font-semibold text-warm-brown mb-1">{t('livret.equipements.tv.title')}</h3>
                <p className="text-sm text-soft-green">{t('livret.equipements.tv.text')}</p>
              </div>
              <div className="bg-cream p-4 rounded-xl text-center">
                <Gamepad2 className="w-8 h-8 text-savoyard mx-auto mb-2" />
                <h3 className="font-semibold text-warm-brown mb-1">{t('livret.equipements.console.title')}</h3>
                <p className="text-sm text-soft-green">{t('livret.equipements.console.text')}</p>
              </div>
            </div>
          </motion.section>

          {/* Contacts & Urgences */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-savoyard/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <Phone className="text-savoyard w-6 h-6" />
              <h2 className="font-playfair text-2xl font-semibold text-warm-brown">{t('livret.contacts.title')}</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-cream p-4 rounded-xl">
                <h3 className="font-semibold text-warm-brown mb-2">{t('livret.contacts.questionTitle')}</h3>
                <p className="text-soft-green mb-3">{t('livret.contacts.questionText')}</p>
                <a 
                  href="tel:+33664498423" 
                  className="font-medium text-savoyard hover:text-light-savoyard transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  +33 6 64 49 84 23
                </a>
              </div>

              <div>
                <h3 className="font-semibold text-warm-brown mb-2">{t('livret.contacts.urgencesTitle')}</h3>
                <ul className="text-soft-green space-y-1">
                  <li><span className="font-medium text-warm-brown">112</span> : {t('livret.contacts.urgences112')}</li>
                  <li><span className="font-medium text-warm-brown">15</span> : {t('livret.contacts.urgences15')}</li>
                  <li><span className="font-medium text-warm-brown">18</span> : {t('livret.contacts.urgences18')}</li>
                </ul>
              </div>
            </div>
          </motion.section>

        </div>
      </div>
    </main>
  );
};

export default LivretAccueil;
