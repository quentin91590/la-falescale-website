// Police Montserrat servie par le site lui-même (caractères latins seulement)
import '@fontsource/montserrat/latin-300.css';
import '@fontsource/montserrat/latin-400.css';
import '@fontsource/montserrat/latin-500.css';
import '@fontsource/montserrat/latin-600.css';
import '@fontsource/montserrat/latin-700.css';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import 'react-day-picker/style.css';
import './index.css';

// --- DÉBUT DU TUEUR DE SERVICE WORKER ---
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(function(registrations) {
    for(let registration of registrations) {
      registration.unregister();
      console.log('Service Worker fantôme détruit !');
    }
  });
}
// --- FIN DU TUEUR DE SERVICE WORKER ---

createRoot(document.getElementById('root')!).render(
  <App />
);
