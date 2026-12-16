import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Send, MessageCircle, Instagram, Facebook, CheckCircle, XCircle, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEO } from '../components/SEO';
import hostImage from '../assets/hosts.png';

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

  // Auto-hide notification after 5 seconds
  useEffect(() => {
    if (notification) {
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
      
      let totalNightsPrice = 0;
      let cleaningFee = 30;
      let touristTax = nightsCount * formData.guests * 2;
      
      const current = new Date(from);
      while (current < to) {
        const month = current.getMonth();
        if (month === 6 || month === 7) { 
          totalNightsPrice += 110;
        } else if (month === 4 || month === 5 || month === 8) {
          totalNightsPrice += 90;
        } else {
          totalNightsPrice += 70;
        }
        current.setDate(current.getDate() + 1);
      }
      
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
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'VOTRE_CLE_WEB3FORMS_ICI',
          subject: `Nouveau message de ${formData.nom} - La Falescale`,
          from_name: formData.nom,
          email: formData.email,
          phone: formData.telephone,
          arrival: formData.dateArrivee,
          departure: formData.dateDepart,
          guests: formData.guests + ' personnes',
          estimated_price: estimatedPriceInfo || 'Non calculable (dates invalides ou incomplètes)',
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ nom: '', email: '', telephone: '', message: '', dateArrivee: '', dateDepart: '', guests: 2 });
        setNotification({ type: 'success', message: t('contactPage.form.success') });
      } else {
        setSubmitStatus('error');
        setNotification({ type: 'error', message: data.message || 'Une erreur est survenue lors de l\'envoi.' });
      }
    } catch (error) {
      console.error('Erreur:', error);
      setSubmitStatus('error');
      setNotification({ type: 'error', message: 'Erreur de connexion au service d\'envoi.' });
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
      {/* Header */}
      <section className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/33999/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1920"
            alt="Contactez les hôtes du gîte La Falescale à Yvoire pour préparer votre séjour"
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
            {t('contactPage.header.title')}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-light px-2 text-cream max-w-3xl"
          >
            {t('contactPage.header.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Contact & Formulaire */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Informations de contact */}
            <div className="animate-slide-in">
              <div className="flex flex-col sm:flex-row gap-8 lg:gap-12">
                {/* Photo des hôtes */}
                <div className="w-full sm:w-1/2 lg:w-80 flex-shrink-0">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-savoyard to-warm-brown rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative bg-cream rounded-2xl overflow-hidden shadow-xl">
                      <img 
                        src={hostImage}
                        alt="Portrait de Quentin et Taïna, vos hôtes au gîte La Falescale à Yvoire" 
                        className="w-full aspect-square object-cover object-[center_30%]"
                        loading="lazy"
                      />
                      <div className="p-4 bg-warm-brown text-cream text-center">
                        <p className="font-playfair text-lg font-bold mb-1">{t('contactPage.hosts.welcome')}</p>
                        <p className="font-playfair text-base italic text-cream/80">— {t('contactPage.hosts.names')}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <h2 className="font-playfair text-3xl font-bold text-warm-brown mb-6 mt-4 sm:mt-0">
                    {t('contactPage.info.title')}
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-savoyard/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-savoyard" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-warm-brown mb-1">{t('contactPage.info.address.title')}</h3>
                        <p className="text-soft-green">
                          La Falescale<br />
                          130 rue des Bouchets, 74140 Yvoire<br />
                          Haute-Savoie, France
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-savoyard/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-savoyard" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-warm-brown mb-1">{t('contactPage.info.email.title')}</h3>
                        <a href="mailto:contact@lafalescale.fr" className="text-soft-green hover:text-savoyard transition-colors">
                          contact@lafalescale.fr
                        </a>
                        <p className="text-sm text-soft-green/80">{t('contactPage.info.email.response')}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-savoyard/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-6 h-6 text-savoyard" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-warm-brown mb-1">{t('contactPage.info.whatsapp.title')}</h3>
                        <div className="flex flex-col">
                          <a href="tel:+33664498423" className="text-soft-green hover:text-savoyard transition-colors">
                            +33 6 64 49 84 23
                          </a>
                          <button 
                            onClick={openWhatsApp}
                            className="text-soft-green hover:text-savoyard transition-colors cursor-pointer text-left"
                          >
                            {t('contactPage.info.whatsapp.response')}
                          </button>
                        </div>
                        <p className="text-sm text-soft-green/80">{t('contactPage.info.phone.available')}</p>
                      </div>
                    </div>
                  </div>

                  {/* Réseaux sociaux */}
                  <div className="mt-8">
                    <h3 className="font-semibold text-warm-brown mb-4">{t('contactPage.info.social.title')}</h3>
                    <div className="flex space-x-4">
                      <a
                        href="https://www.instagram.com/lafalescale"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                        aria-label="Visiter notre page Instagram"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>
                      <a
                        href="https://www.facebook.com/lafalescale"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                        aria-label="Visiter notre page Facebook"
                      >
                        <Facebook className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Formulaire de contact */}
            <div id="contact-form" className="bg-cream p-8 rounded-2xl shadow-lg animate-slide-up">
              <h2 className="font-playfair text-2xl font-bold text-warm-brown mb-6">
                {t('contactPage.form.title')}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-warm-brown font-medium mb-2">
                      {t('contactPage.form.name')}
                    </label>
                    <input
                      type="text"
                      name="nom"
                      required
                      value={formData.nom}
                      onChange={handleChange}
                      className="w-full p-3 border border-soft-green/30 rounded-lg focus:ring-2 focus:ring-savoyard focus:border-transparent"
                      placeholder={t('contactPage.form.namePlaceholder')}
                    />
                  </div>
                  <div>
                    <label className="block text-warm-brown font-medium mb-2">
                      {t('contactPage.form.email')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 border border-soft-green/30 rounded-lg focus:ring-2 focus:ring-savoyard focus:border-transparent"
                      placeholder={t('contactPage.form.emailPlaceholder')}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-warm-brown font-medium mb-2">
                    {t('contactPage.form.phone')}
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full p-3 border border-soft-green/30 rounded-lg focus:ring-2 focus:ring-savoyard focus:border-transparent"
                    placeholder={t('contactPage.form.phonePlaceholder')}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-warm-brown font-medium mb-2">
                      {t('contactPage.form.arrival')}
                    </label>
                    <input
                      type="date"
                      name="dateArrivee"
                      min={todayStr}
                      value={formData.dateArrivee}
                      onChange={handleChange}
                      className="w-full p-3 border border-soft-green/30 rounded-lg focus:ring-2 focus:ring-savoyard focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-warm-brown font-medium mb-2">
                      {t('contactPage.form.departure')}
                    </label>
                    <input
                      type="date"
                      name="dateDepart"
                      min={minDepartureStr}
                      value={formData.dateDepart}
                      onChange={handleChange}
                      className="w-full p-3 border border-soft-green/30 rounded-lg focus:ring-2 focus:ring-savoyard focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-warm-brown font-medium mb-2">
                    {t('reservationPage.form.guests', 'Nombre de personnes')}
                  </label>
                  <select
                    name="guests"
                    className="w-full p-3 border border-soft-green/30 rounded-lg focus:ring-2 focus:ring-savoyard focus:border-transparent"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                  >
                    <option value={1}>{t('reservationPage.form.guest1', '1 personne')}</option>
                    <option value={2}>{t('reservationPage.form.guest2', '2 personnes')}</option>
                    <option value={3}>{t('reservationPage.form.guest3', '3 personnes')}</option>
                    <option value={4}>{t('reservationPage.form.guest4', '4 personnes')}</option>
                  </select>
                </div>

                <div className="flex justify-end mt-1">
                  <Link to="/reservation" className="text-sm font-medium text-savoyard hover:underline flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {t('contactPage.form.checkCalendar')}
                  </Link>
                </div>

                {availabilityStatus && availabilityStatus !== 'checking' && (
                  <div className={`p-4 rounded-lg mt-2 text-center font-medium ${
                    availabilityStatus === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {availabilityStatus === 'available' && t('contactPage.form.datesAvailable')}
                    {availabilityStatus === 'unavailable' && t('contactPage.form.datesUnavailable')}
                  </div>
                )}

                {availabilityStatus === 'available' && estimatedPriceInfo && (
                  <div className="p-4 rounded-xl border border-savoyard/20 bg-savoyard/5 text-warm-brown text-sm space-y-2 mt-4">
                    <div className="flex justify-between font-semibold text-base mb-3 border-b border-savoyard/10 pb-2">
                      <span>{t('reservationPage.priceDetails.title', 'Détail du tarif estimé')}</span>
                    </div>
                    {(() => {
                      const from = new Date(formData.dateArrivee);
                      const to = new Date(formData.dateDepart);
                      const nightsCount = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
                      
                      let totalNightsPrice = 0;
                      let cleaningFee = 30;
                      let touristTax = nightsCount * formData.guests * 2;
                      
                      const current = new Date(from);
                      while (current < to) {
                        const month = current.getMonth();
                        if (month === 6 || month === 7) { 
                          totalNightsPrice += 110;
                        } else if (month === 4 || month === 5 || month === 8) {
                          totalNightsPrice += 90;
                        } else {
                          totalNightsPrice += 70;
                        }
                        current.setDate(current.getDate() + 1);
                      }
                      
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
                  <label className="block text-warm-brown font-medium mb-2">
                    {t('contactPage.form.message')}
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-3 border border-soft-green/30 rounded-lg focus:ring-2 focus:ring-savoyard focus:border-transparent resize-none"
                    placeholder={t('contactPage.form.messagePlaceholder')}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-savoyard hover:bg-light-savoyard text-cream py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <Send className={`w-5 h-5 ${isSubmitting ? 'animate-pulse' : ''}`} />
                  <span>{isSubmitting ? 'Envoi en cours...' : t('contactPage.form.send')}</span>
                </button>
              </form>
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
