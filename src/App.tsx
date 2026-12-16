import { useEffect, Suspense, lazy } from 'react';
import 'leaflet/dist/leaflet.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import ReservationButton from './components/ReservationButton';
import './i18n';

const Home = lazy(() => import('./pages/Home'));
const Reservation = lazy(() => import('./pages/Reservation'));
const LeGite = lazy(() => import('./pages/LeGite'));
const Activites = lazy(() => import('./pages/Activites'));
const Ski = lazy(() => import('./pages/Ski'));
const Contact = lazy(() => import('./pages/Contact'));
const Acces = lazy(() => import('./pages/Acces'));
const LivretAccueil = lazy(() => import('./pages/LivretAccueil'));

// Composant pour remonter en haut lors du changement de page
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Le livret d'accueil s'ouvre avec le lien personnel envoyé aux voyageurs
// (/livret-bienvenue-<clé>) : la clé n'est écrite nulle part dans le code du site.
const PREFIXE_LIVRET = '/livret-bienvenue-';
function AutresPages() {
  const { pathname } = useLocation();
  if (pathname.startsWith(PREFIXE_LIVRET)) {
    return <LivretAccueil cle={pathname.slice(PREFIXE_LIVRET.length)} />;
  }
  return null;
}

function App() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen bg-cream text-warm-brown font-playfair text-2xl">Chargement...</div>}>
      {/* Les animations suivent le réglage « réduire les animations » de l'appareil */}
      <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-cream font-montserrat text-warm-brown">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/reservation" element={<Reservation />} />
              <Route path="/le-gite" element={<LeGite />} />
              <Route path="/activites" element={<Activites />} />
              <Route path="/ski" element={<Ski />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/acces" element={<Acces />} />
              <Route path="*" element={<AutresPages />} />
            </Routes>
          </main>
          <Footer />
          <ReservationButton />
        </div>
      </Router>
      </MotionConfig>
    </Suspense>
  );
}

export default App;