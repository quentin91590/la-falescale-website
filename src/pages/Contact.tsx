import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Mail, Send, MessageCircle, Instagram, Facebook, CheckCircle, XCircle, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEO } from '../components/SEO';
import { prixDesNuits } from '../tarifs';
import hostImage from '../assets/hosts.webp';

const Contact = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    message: '',
    dateArrivee: '',
    dateDepart: '',
    guests: 2,
  });

  const [blockedDates, setBlockedDates] = useState<{start: Date, end: Date}[]>([]);
  const [availabilityStatus, setAvailabilityStatus] = useState<'available' | 'unavailable' | 'checking' | null>(null);

  useEffect(() => {
    const fetchCalendar = async () => {
      try {
        const response = await fetch('/api/calendar');
        const data = await response.json();
        if (data.success) {
          const dates = data.bookedDates.map((b: any) => ({
            start: new Date(b.start),
            end: new Date(b.end)
          }));
          setBlockedDates(dates);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchCalendar();
  }, []);

  useEffect(() => {
    if (formData.dateArrivee && formData.dateDepart && blockedDates.length > 0) {
      setAvailabilityStatus('checking');
      const start = new Date(formData.dateArrivee);
      const end = new Date(formData.dateDepart);
      
      if (isNaN(start.getTime()) || isNaN(end.getTime()) || start >= end) {
        setAvailabilityStatus(null);
        return;
      }

      let isBooked = false;
      for (const booking of blockedDates) {
        if (start < booking.end && end > booking.start) {
          isBooked = true;
          break;
        }
      }
      setAvailabilityStatus(isBooked ? 'unavailable' : 'available');
    } else {
      setAvailabilityStatus(null);
    }
  }, [formData.dateArrivee, formData.dateDepart, blockedDates]);

  useEffect(() => {
    const arrival = searchParams.get('arrival');
    const departure = searchParams.get('departure');
    if (arrival || departure) {
      setFormData(prev => ({
        ...prev,
        dateArrivee: arrival ? arrival.split('/').reverse().join('-') : prev.dateArrivee, // convert dd/MM/yyyy to yyyy-MM-dd if needed, but our input is type date which expects yyyy-mm-dd
        dateDepart: departure ? departure.split('/').reverse().join('-') : prev.dateDepart,
      }));
      
      // Give time for render then scroll
      setTimeout(() => {
        document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  }, [searchParams]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Les erreurs restent affichées : seules les confirmations disparaissent seules
  const [envoiAvecDates, setEnvoiAvecDates] = useState(false);
  useEffect(() => {
    if (notification && notification.type === 'success') {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Price Calculation Logic
  let estimatedPriceInfo = '';
  let computedTotal = 0;
  if (formData.dateArrivee && formData.dateDepart && availabilityStatus !== 'unavailable') {
    const from = new Date(formData.dateArrivee);
    const to = new Date(formData.dateDepart);
    if (!isNaN(from.getTime()) && !isNaN(to.getTime()) && from < to) {
      const nightsCount = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
      
      const totalNightsPrice = prixDesNuits(from, to);
      let cleaningFee = 30;
      let touristTax = nightsCount * formData.guests * 2;
      
      computedTotal = totalNightsPrice + cleaningFee + touristTax;
      estimatedPriceInfo = `${nightsCount} nuits (${totalNightsPrice}€) + Frais de ménage (${cleaningFee}€) + Taxes de séjour (${touristTax}€ pour ${formData.guests} pers.) = Total estimé: ${computedTotal}€`;
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setNotification(null);

    try {
      // Utilisation de Web3Forms pour l'envoi d'email sans backend
      const { guests, ...otherData } = formData;
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '805483ad-3a20-4df8-ae0d-8163eddf2de8',
          subject: `Nouveau message de ${formData.nom} - La Falescale`,
          from_name: formData.nom,
          email: formData.email,
          phone: formData.telephone,
          arrival: formData.dateArrivee,
          departure: formData.dateDepart,
          guests: formData.guests + ' personnes',
          estimated_price: estimatedPriceInfo || 'Non calculable (dates invalides ou incomplètes)',
          message: formData.message.trim() || '(Pas de message, demande de réservation pour les dates indiquées)',
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setEnvoiAvecDates(Boolean(formData.dateArrivee && formData.dateDepart));
        setSubmitStatus('success');
        setFormData({ nom: '', email: '', telephone: '', message: '', dateArrivee: '', dateDepart: '', guests: 2 });
        document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        console.error('Web3Forms :', data.message);
        setSubmitStatus('error');
        setNotification({ type: 'error', message: t('contactPage.form.errorSend') });
      }
    } catch (error) {
      console.error('Erreur:', error);
      setSubmitStatus('error');
      setNotification({ type: 'error', message: t('contactPage.form.errorSend') });
    } finally {
      setIsSubmitting(false);
    }
  };

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === 'dateArrivee') {
      const newArrival = value;
      const minDep = new Date(newArrival);
      minDep.setDate(minDep.getDate() + 2);
      const minDepStr = minDep.toISOString().split('T')[0];
      
      setFormData(prev => {
        const updates: Partial<typeof prev> = { [name]: value };
        if (prev.dateDepart && prev.dateDepart < minDepStr) {
          updates.dateDepart = ''; // clear if invalid
        }
        return { ...prev, ...updates };
      });
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const today = new Date();
  // Adjust for timezone offset for simple string comparison/setting
  const localToday = new Date(today.getTime() - (today.getTimezoneOffset() * 60000));
  const todayStr = localToday.toISOString().split('T')[0];

  let minDepartureStr = todayStr;
  if (formData.dateArrivee) {
    const minDep = new Date(formData.dateArrivee);
    minDep.setDate(minDep.getDate() + 2);
    minDepartureStr = minDep.toISOString().split('T')[0];
  } else {
    const minDep = new Date(localToday);
    minDep.setDate(minDep.getDate() + 2);
    minDepartureStr = minDep.toISOString().split('T')[0];
  }

  const openWhatsApp = () => {
    window.open('https://wa.me/33664498423', '_blank');
  };

  return (
    <main className="pt-20">
      <SEO 
        title="Contact - La Falescale - Gîte à Yvoire"
        description="Une question ? Besoin d'informations pour votre séjour ? Contactez les hôtes du gîte La Falescale à Yvoire par email, téléphone ou via notre formulaire."
      />
      {/* Contact : coordonnées à gauche, formulaire à droite, alignés sur la même ligne de départ */}
      <section className="pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Coordonnées */}
            <div className="lg:col-span-5">
              <h1 className="font-latienne text-5xl md:text-6xl text-warm-brown mb-4">
                {t('contactPage.header.title')}
              </h1>
              <p className="text-soft-green text-lg leading-relaxed mb-8">
                {t('contactPage.header.subtitle')}
              </p>

              <div className="flex items-center gap-4 mb-8">
                <img
                  src={hostImage}
                  alt={t('home.hosts.alt')}
                  className="w-20 h-20 rounded-full object-cover object-[center_30%] flex-shrink-0"
                  loading="lazy"
                />
                <div>
                  <p className="font-latienne text-2xl text-warm-brown leading-tight">{t('contactPage.hosts.names')}</p>
                  <p className="text-soft-green">{t('contactPage.hosts.role')}</p>
                </div>
              </div>

              <dl className="border-t border-warm-brown/15">
                <div className="py-5 border-b border-warm-brown/15">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-soft-green mb-1">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {t('contactPage.info.whatsapp.title')}
                  </dt>
                  <dd className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <a href="tel:+33664498423" className="text-xl font-semibold text-warm-brown hover:text-savoyard transition-colors">
                      +33 6 64 49 84 23
                    </a>
                    <a href="https://wa.me/33664498423" target="_blank" rel="noopener noreferrer" className="lien text-sm">
                      {t('contactPage.info.whatsappAction')}
                    </a>
                  </dd>
                  <dd className="text-sm text-soft-green mt-1">{t('contactPage.info.phone.available')}</dd>
                </div>
                <div className="py-5 border-b border-warm-brown/15">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-soft-green mb-1">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    {t('contactPage.info.email.title')}
                  </dt>
                  <dd>
                    <a href="mailto:contact@lafalescale.fr" className="text-xl font-semibold text-warm-brown hover:text-savoyard transition-colors break-all">
                      contact@lafalescale.fr
                    </a>
                  </dd>
                  <dd className="text-sm text-soft-green mt-1">{t('contactPage.info.email.response')}</dd>
                </div>
                <div className="py-5 border-b border-warm-brown/15">
                  <dt className="flex items-center gap-2 text-sm font-semibold text-soft-green mb-1">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    {t('contactPage.info.address.title')}
                  </dt>
                  <dd className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-lg text-warm-brown">130 rue des Bouchets, 74140 Yvoire</span>
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=130+rue+des+Bouchets+74140+Yvoire"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lien text-sm"
                    >
                      {t('contactPage.info.directions')}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="flex items-center gap-6 mt-6">
                <a href="https://www.instagram.com/lafalescale" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[44px] font-medium text-warm-brown hover:text-savoyard transition-colors">
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                  Instagram
                </a>
                <a href="https://www.facebook.com/lafalescale" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[44px] font-medium text-warm-brown hover:text-savoyard transition-colors">
                  <Facebook className="w-5 h-5" aria-hidden="true" />
                  Facebook
                </a>
              </div>
            </div>

            {/* Formulaire */}
            <div id="contact-form" className="lg:col-span-7 bg-cream rounded-2xl shadow-lg p-6 sm:p-10 scroll-mt-28">
              <h2 className="font-latienne text-3xl md:text-4xl text-warm-brown mb-2">
                {t('contactPage.form.title')}
              </h2>
              <p className="text-soft-green mb-8">{t('contactPage.form.subtitle')}</p>

              {submitStatus === 'success' ? (
                <div role="status" className="py-4">
                  <CheckCircle className="w-12 h-12 text-savoyard mb-4" aria-hidden="true" />
                  <p className="font-latienne text-3xl text-warm-brown mb-3">{t('contactPage.merci.titre')}</p>
                  <p className="text-warm-brown text-lg mb-2">{t('contactPage.merci.texte')}</p>
                  {envoiAvecDates && <p className="text-soft-green mb-2">{t('contactPage.merci.reservation')}</p>}
                  <p className="text-soft-green mb-8">
                    {t('contactPage.merci.whatsapp')}{' '}
                    <a href="https://wa.me/33664498423" target="_blank" rel="noopener noreferrer" className="lien">WhatsApp</a>
                  </p>
                  <button type="button" onClick={() => setSubmitStatus(null)} className="btn btn-secondaire">
                    {t('contactPage.merci.autre')}
                  </button>
                </div>
              ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="nom" className="etiquette">{t('contactPage.form.name')}</label>
                    <input id="nom" type="text" name="nom" required autoComplete="name" value={formData.nom} onChange={handleChange} className="champ" placeholder={t('contactPage.form.namePlaceholder')} />
                  </div>
                  <div>
                    <label htmlFor="email" className="etiquette">{t('contactPage.form.email')}</label>
                    <input id="email" type="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange} className="champ" placeholder={t('contactPage.form.emailPlaceholder')} />
                  </div>
                </div>
                <div>
                  <label htmlFor="telephone" className="etiquette">{t('contactPage.form.phone')}</label>
                  <input id="telephone" type="tel" name="telephone" autoComplete="tel" value={formData.telephone} onChange={handleChange} className="champ" placeholder={t('contactPage.form.phonePlaceholder')} />
                </div>

                <fieldset className="pt-2">
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <legend className="text-base font-semibold text-warm-brown">{t('contactPage.form.stay')}</legend>
                    <Link to="/reservation" className="lien text-sm inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      {t('contactPage.form.checkCalendar')}
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="dateArrivee" className="etiquette">{t('contactPage.form.arrival')}</label>
                      <input id="dateArrivee" type="date" name="dateArrivee" min={todayStr} value={formData.dateArrivee} onChange={handleChange} className="champ" />
                    </div>
                    <div>
                      <label htmlFor="dateDepart" className="etiquette">{t('contactPage.form.departure')}</label>
                      <input id="dateDepart" type="date" name="dateDepart" min={minDepartureStr} value={formData.dateDepart} onChange={handleChange} className="champ" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor="guests" className="etiquette">{t('reservationPage.form.guests', 'Nombre de personnes')}</label>
                      <select
                        id="guests"
                        name="guests"
                        className="champ"
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                      >
                        <option value={1}>{t('reservationPage.form.guest1', '1 personne')}</option>
                        <option value={2}>{t('reservationPage.form.guest2', '2 personnes')}</option>
                        <option value={3}>{t('reservationPage.form.guest3', '3 personnes')}</option>
                        <option value={4}>{t('reservationPage.form.guest4', '4 personnes')}</option>
                      </select>
                    </div>
                  </div>
                </fieldset>

                {availabilityStatus && availabilityStatus !== 'checking' && (
                  <div className={`p-4 rounded-md mt-2 text-center font-medium ${
                    availabilityStatus === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {availabilityStatus === 'available' && t('contactPage.form.datesAvailable')}
                    {availabilityStatus === 'unavailable' && t('contactPage.form.datesUnavailable')}
                  </div>
                )}

                {availabilityStatus === 'available' && estimatedPriceInfo && (
                  <div className="p-4 rounded-md border border-warm-brown/15 bg-cream text-warm-brown text-sm space-y-2 mt-4">
                    <div className="flex justify-between font-semibold text-base mb-3 border-b border-savoyard/10 pb-2">
                      <span>{t('reservationPage.priceDetails.title', 'Détail du tarif estimé')}</span>
                    </div>
                    {(() => {
                      const from = new Date(formData.dateArrivee);
                      const to = new Date(formData.dateDepart);
                      const nightsCount = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
                      
                      const totalNightsPrice = prixDesNuits(from, to);
                      let cleaningFee = 30;
                      let touristTax = nightsCount * formData.guests * 2;
                      
                      const total = totalNightsPrice + cleaningFee + touristTax;
                      
                      return (
                        <>
                          <div className="flex justify-between">
                            <span>{nightsCount} {nightsCount > 1 ? t('reservationPage.priceDetails.nights', 'nuits') : t('reservationPage.priceDetails.night', 'nuit')}</span>
                            <span>{totalNightsPrice} €</span>
                          </div>
                          <div className="flex justify-between">
                            <span>{t('reservationPage.priceDetails.cleaning', 'Frais de ménage')}</span>
                            <span>{cleaningFee} €</span>
                          </div>
                          <div className="flex justify-between">
                            <span>{t('reservationPage.priceDetails.tax', 'Taxes de séjour')} ({formData.guests} pers.)</span>
                            <span>{touristTax} €</span>
                          </div>
                          <div className="flex justify-between font-bold text-base mt-2 pt-2 border-t border-savoyard/10">
                            <span>{t('reservationPage.priceDetails.total', 'Total estimé')}</span>
                            <span>{total} €</span>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                )}

                <div>
                  <label htmlFor="message" className="etiquette">{t('contactPage.form.message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="champ resize-y"
                    placeholder={t('contactPage.form.messagePlaceholder')}
                  />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn btn-primaire w-full sm:w-auto sm:px-8">
                  <Send className="w-5 h-5" aria-hidden="true" />
                  <span>{isSubmitting ? t('contactPage.form.sending') : t('contactPage.form.send')}</span>
                </button>
              </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className={`fixed bottom-6 right-6 z-50 flex items-center p-4 rounded-lg shadow-2xl max-w-md ${
              notification.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            <div className="flex-shrink-0 mr-3">
              {notification.type === 'success' ? (
                <CheckCircle className="w-6 h-6 text-green-500" />
              ) : (
                <XCircle className="w-6 h-6 text-red-500" />
              )}
            </div>
            <div className="flex-1 font-medium">
              {notification.message}
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="ml-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Fermer la notification"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Contact;
