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
const MentionsLegales = lazy(() => import('./pages/PagesLegales').then((m) => ({ default: m.MentionsLegales })));
const Confidentialite = lazy(() => import('./pages/PagesLegales').then((m) => ({ default: m.Confidentialite })));
const PageIntrouvable = lazy(() => import('./pages/PagesLegales').then((m) => ({ default: m.PageIntrouvable })));

// Une fois l'accueil affiché, on charge les autres pages en arrière-plan :
// plus d'écran d'attente quand on change de page.
function PrechargerPages() {
  useEffect(() => {
    const charger = () => {
      import('./pages/Reservation');
      import('./pages/LeGite');
      import('./pages/Activites');
      import('./pages/Ski');
      import('./pages/Contact');
      import('./pages/Acces');
    };
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const id = ric ? ric(charger) : window.setTimeout(charger, 1500);
    return () => { if (!ric) window.clearTimeout(id); };
  }, []);
  return null;
}

// Composant pour remonter en haut lors du changement de page
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // La page peut se charger un peu après : on attend que la section existe (2 s au plus)
    let essais = 0;
    const minuteur = window.setInterval(() => {
      const cible = document.getElementById(hash.slice(1));
      if (cible || ++essais > 40) {
        window.clearInterval(minuteur);
        cible?.scrollIntoView({ block: 'start' });
      }
    }, 50);
    return () => window.clearInterval(minuteur);
  }, [pathname, hash]);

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
  return <PageIntrouvable />;
}

function App() {
  return (
    <>
      {/* Les animations suivent le réglage « réduire les animations » de l'appareil */}
      <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <PrechargerPages />
        <div className="min-h-screen bg-cream font-montserrat text-warm-brown">
          <Header />
          <main>
            {/* En attendant une page : l'en-tête reste, la zone de contenu reste simplement vide */}
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/reservation" element={<Reservation />} />
              <Route path="/le-gite" element={<LeGite />} />
              <Route path="/activites" element={<Activites />} />
              <Route path="/ski" element={<Ski />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/acces" element={<Acces />} />
              <Route path="/mentions-legales" element={<MentionsLegales />} />
              <Route path="/confidentialite" element={<Confidentialite />} />
              <Route path="*" element={<AutresPages />} />
            </Routes>
            </Suspense>
          </main>
          <Footer />
          <ReservationButton />
        </div>
      </Router>
      </MotionConfig>
    </>
  );
}

export default App;