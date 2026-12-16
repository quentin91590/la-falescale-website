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
