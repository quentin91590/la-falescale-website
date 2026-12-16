import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Users, Clock, CheckCircle, AlertCircle, Mail, Star } from 'lucide-react';
import { SEO } from '../components/SEO';
import QuestionsFrequentes from '../components/QuestionsFrequentes';
import { prixDesNuits } from '../tarifs';
import imageExterieur2 from '../assets/Extérieurs (2).webp';
import { DayPicker, DateRange } from 'react-day-picker';
import { eachDayOfInterval, format } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';

interface BlockedRange {
  start: string;
  end: string;
}

const Reservation = () => {
  const { t, i18n } = useTranslation();

  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);
  const [blockedDates, setBlockedDates] = useState<Date[]>([]);
  const [isError, setIsError] = useState(false);
  const [datesManquantes, setDatesManquantes] = useState(false);
  const [numberOfMonths, setNumberOfMonths] = useState(1);

  const handleSelect = (range: DateRange | undefined) => {
    if (!range) {
      setDateRange(undefined);
      return;
    }

    if (range.from && range.to) {
      // Validate minimum 2 nights (which means 3 days: from, middle, to)
      const diffTime = range.to.getTime() - range.from.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      // If the selected range is less than 2 nights (2 days difference)
      if (diffDays > 0 && diffDays < 2) {
        // Just select the 'from' date to let user pick a correct 'to' date
        setDateRange({ from: range.from, to: undefined });
        return;
      }

      // Check for overlapping blocked dates
      const isOverlapping = blockedDates.some((blockedDate) => {
        const blockTime = new Date(blockedDate.getFullYear(), blockedDate.getMonth(), blockedDate.getDate()).getTime();
        const fromTime = new Date(range.from!.getFullYear(), range.from!.getMonth(), range.from!.getDate()).getTime();
        const toTime = new Date(range.to!.getFullYear(), range.to!.getMonth(), range.to!.getDate()).getTime();
        
        return blockTime >= fromTime && blockTime <= toTime;
      });

      if (isOverlapping) {
        // Overlap detected, reset 'to' date
        setDateRange({ from: range.from, to: undefined });
        return;
      }
    }

    setDateRange(range);
    if (range?.from && range?.to) setDatesManquantes(false);
  };

  // Dynamic translated data
  const tarifs = t('reservationPage.tarifs', { returnObjects: true }) as {
    saison: string;
    prix: number;
  }[];

  const cancellation = t('reservationPage.cancellation', { returnObjects: true }) as string[];

  const conditions = t('reservationPage.conditions', { returnObjects: true }) as {
    icon: string;
    title: string;
    detail: string;
  }[];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return <Clock className="w-8 h-8 text-savoyard mx-auto mb-3" />;
      case 'CheckCircle': return <CheckCircle className="w-8 h-8 text-savoyard mx-auto mb-3" />;
      case 'AlertCircle': return <AlertCircle className="w-8 h-8 text-savoyard mx-auto mb-3" />;
      default: return null;
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setNumberOfMonths(2);
      else setNumberOfMonths(1);
    };
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchCalendar = async () => {
      try {
        const response = await fetch('/api/calendar');
        const data = await response.json();
        
        if (data.success) {
          const dates: Date[] = [];
          data.bookedDates.forEach((range: BlockedRange) => {
            const start = new Date(range.start);
            const end = new Date(range.end);
            end.setDate(end.getDate() - 1); // Checkout day shouldn't be blocked entirely
            if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && start <= end) {
              const days = eachDayOfInterval({ start, end });
              dates.push(...days);
            }
          });
          setBlockedDates(dates);
        } else {
          setIsError(true);
        }
      } catch (error) {
        console.error(error);
        setIsError(true);
      }
    };
    fetchCalendar();
  }, []);

  const navigate = useNavigate();

  const handleBookingRequest = () => {
    if (!dateRange || !dateRange.from || !dateRange.to) {
      setDatesManquantes(true);
      return;
    }
    setDatesManquantes(false);
    
    const startStr = format(dateRange.from, 'dd/MM/yyyy');
    const endStr = format(dateRange.to, 'dd/MM/yyyy');
    navigate(`/contact?arrival=${encodeURIComponent(startStr)}&departure=${encodeURIComponent(endStr)}`);
  };

  const openAirbnb = () => {
    window.open('https://www.airbnb.fr/rooms/1697694660538040625?unique_share_id=db2171ea-c668-40e3-a031-ffa8be1a8c97&viralityEntryPoint=1&s=76', '_blank');
  };

  return (
    <main className="pt-20">
      <SEO 
        title="Réservation - La Falescale - Gîte à Yvoire"
        description="Réservez votre séjour au gîte La Falescale à Yvoire. Consultez nos tarifs, disponibilités et conditions de réservation pour vos vacances au Lac Léman."
      />
      {/* Header */}
      <section className="relative w-full h-[28vh] sm:h-[40vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={imageExterieur2}
            alt="Ambiance détente pour préparer votre réservation au gîte La Falescale"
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
            {t('reservationPage.header.title')}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl font-medium px-2 text-cream max-w-3xl texte-photo"
          >
            {t('reservationPage.header.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Réservation Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Formulaire */}
            <div className="flex-1 bg-cream p-5 sm:p-8 rounded-2xl shadow-lg w-full overflow-hidden">
              <h2 className="font-latienne text-3xl text-warm-brown mb-6">
                {t('reservationPage.form.title')}
              </h2>
              <p className="text-soft-green mb-6">
                {t('reservationPage.form.subtitle')}
              </p>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex justify-center mx-auto overflow-x-auto max-w-full">
                  <DayPicker
                    mode="range"
                    selected={dateRange}
                    onSelect={handleSelect}
                    disabled={[
                      ...blockedDates,
                      { before: new Date() }
                    ]}
                    modifiers={{ booked: blockedDates }}
                    locale={i18n.language === 'fr' ? fr : enUS}
                    numberOfMonths={numberOfMonths}
                    className="mx-auto"
                    modifiersClassNames={{
                      selected: 'bg-savoyard text-cream rounded-md',
                      range_start: 'bg-savoyard text-cream rounded-l-md',
                      range_end: 'bg-savoyard text-cream rounded-r-md',
                      range_middle: 'bg-savoyard/10 text-warm-brown',
                      booked: 'rdp-day_booked', 
                    }}
                  />
                </div>

                <div>
                  <label className="block text-warm-brown font-medium mb-2">
                    {t('reservationPage.form.guests')}
                  </label>
                  <select
                    className="w-full p-3 border border-soft-green/30 rounded-lg focus:ring-2 focus:ring-savoyard focus:border-transparent"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                  >
                    <option value={1}>{t('reservationPage.form.guest1')}</option>
                    <option value={2}>{t('reservationPage.form.guest2')}</option>
                    <option value={3}>{t('reservationPage.form.guest3')}</option>
                    <option value={4}>{t('reservationPage.form.guest4')}</option>
                  </select>
                </div>

                {dateRange?.from && dateRange?.to && (
                  <div className="mt-6 p-4 rounded-xl border border-savoyard/20 bg-savoyard/5 text-warm-brown text-sm space-y-2">
                    <div className="flex justify-between font-semibold text-base mb-3 border-b border-savoyard/10 pb-2">
                      <span>{t('reservationPage.priceDetails.title', 'Détail du tarif estimé')}</span>
                    </div>
                    {(() => {
                      const from = dateRange.from;
                      const to = dateRange.to;
                      const nightsCount = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
                      
                      const totalNightsPrice = prixDesNuits(from, to);
                      let cleaningFee = 30;
                      let touristTax = nightsCount * guests * 2;
                      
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
                            <span>{t('reservationPage.priceDetails.tax', 'Taxes de séjour')} ({guests} pers.)</span>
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

                {/* Bon à savoir : l'essentiel des conditions, visible avant d'envoyer la demande */}
                <div className="rounded-xl bg-soft-green/10 p-4 text-sm text-warm-brown">
                  <p className="font-semibold mb-2">{t('reservationPage.form.goodToKnow')}</p>
                  <ul className="space-y-1.5 text-soft-green">
                    <li className="flex gap-2"><Clock className="w-4 h-4 mt-0.5 text-savoyard flex-shrink-0" aria-hidden="true" />{conditions[0]?.title} {conditions[0]?.detail.toLowerCase()}, {conditions[1]?.title.toLowerCase()} {conditions[1]?.detail.toLowerCase()}</li>
                    <li className="flex gap-2"><CheckCircle className="w-4 h-4 mt-0.5 text-savoyard flex-shrink-0" aria-hidden="true" />{cancellation[0]}</li>
                    <li className="flex gap-2"><CheckCircle className="w-4 h-4 mt-0.5 text-savoyard flex-shrink-0" aria-hidden="true" />{cancellation[1]}</li>
                  </ul>
                  <a href="#conditions" className="inline-block mt-2 text-savoyard font-medium underline underline-offset-2 hover:text-light-savoyard">
                    {t('reservationPage.form.allConditions')}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleBookingRequest}
                  className="btn btn-primaire w-full"
                >
                  <Mail className="w-5 h-5" aria-hidden="true" />
                  <span>{t('reservationPage.form.send')}</span>
                </button>
                <p className="text-sm text-soft-green text-center -mt-2">{t('reservationPage.form.notFirm')}</p>

                {datesManquantes && (
                  <p role="alert" className="p-4 rounded-lg text-center font-medium bg-savoyard/10 text-savoyard">
                    {t('reservationPage.form.missingDates')}
                  </p>
                )}

                {isError && (
                  <div role="status" className="p-4 rounded-lg bg-savoyard/10 text-warm-brown text-sm">
                    <p className="font-semibold mb-1">{t('reservationPage.form.errorCheck')}</p>
                    <p>
                      {t('reservationPage.form.errorAlternative')}{' '}
                      <a href="https://wa.me/33664498423" target="_blank" rel="noopener noreferrer" className="lien">WhatsApp</a>
                      {' · '}
                      <button type="button" onClick={openAirbnb} className="lien">Airbnb</button>
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* Réservation directe */}
            <div className="w-full lg:w-1/3 lg:max-w-sm flex-shrink-0 space-y-6">
              <div className="bg-cream p-6 sm:p-8 rounded-2xl shadow-lg">
                <h3 className="font-latienne text-2xl text-warm-brown mb-3">
                  {t('reservationPage.direct.title')}
                </h3>
                <p className="flex items-center gap-2 text-warm-brown font-semibold mb-2">
                  <Star className="w-5 h-5 text-savoyard fill-current" aria-hidden="true" />
                  {t('avis.note')}
                </p>
                <p className="text-soft-green mb-6">
                  {t('reservationPage.direct.text')}
                </p>
                <div className="space-y-4">
                  <button
                    onClick={openAirbnb}
                    className="btn btn-secondaire w-full"
                  >
                    {t('reservationPage.direct.airbnb')}
                  </button>
                </div>
              </div>

              <div className="bg-cream p-8 rounded-2xl shadow-lg">
                <h3 className="font-latienne text-xl text-warm-brown mb-4">
                  {t('reservationPage.capacity.title')}
                </h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 bg-savoyard/10 rounded-lg">
                    <Users className="w-8 h-8 text-savoyard mx-auto mb-2" />
                    <p className="font-semibold text-warm-brown">{t('reservationPage.capacity.persons')}</p>
                    <p className="text-sm text-soft-green">{t('reservationPage.capacity.max')}</p>
                  </div>
                  <div className="p-4 bg-savoyard/10 rounded-lg">
                    <CalendarIcon className="w-8 h-8 text-savoyard mx-auto mb-2" />
                    <p className="font-semibold text-warm-brown">{t('reservationPage.capacity.nights')}</p>
                    <p className="text-sm text-soft-green">{t('reservationPage.capacity.min')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="py-16 bg-soft-green/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-latienne text-4xl text-warm-brown mb-4">
              {t('reservationPage.tarifsTitle')}
            </h2>
            <p className="text-soft-green text-lg">
              {t('reservationPage.tarifsSubtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tarifs.map((tarif, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="font-semibold text-warm-brown text-center mb-2">{tarif.saison}</h3>
                <div className="flex flex-col items-center justify-center mb-4">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-3xl font-bold text-savoyard">{t('reservationPage.prixNuit', { prix: tarif.prix })}</span>
                    <span className="text-soft-green">{t('reservationPage.night')}</span>
                  </div>
                  <p className="text-xs text-warm-brown font-medium opacity-80 mt-1">{t('reservationPage.cleaningFee')}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-sm text-soft-green">
              {t('reservationPage.tax')}
            </p>
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section id="conditions" className="py-16 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-latienne text-4xl text-warm-brown mb-4">
              {t('reservationPage.conditionsTitle')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {conditions.map((condition, index) => (
              <div key={index} className="bg-cream p-6 rounded-xl shadow-md text-center">
                {getIcon(condition.icon)}
                <h3 className="font-semibold text-warm-brown mb-2">{condition.title}</h3>
                <p className="text-sm text-soft-green">{condition.detail}</p>
              </div>
            ))}
          </div>
          <div className="max-w-3xl mx-auto mt-12 bg-cream p-8 rounded-xl">
            <h3 className="font-latienne text-xl text-warm-brown mb-4">
              {t('reservationPage.cancellationTitle')}
            </h3>
            <ul className="space-y-2 text-soft-green">
              {cancellation.map((item, idx) => <li key={idx} className="flex gap-2"><CheckCircle className="w-4 h-4 mt-1 text-savoyard flex-shrink-0" aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <QuestionsFrequentes />
    </main>
  );
};

export default Reservation;
