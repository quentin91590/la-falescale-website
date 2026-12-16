import { Star, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LIEN_AVIS = 'https://www.airbnb.fr/rooms/1697694660538040625/reviews';

interface Avis { texte: string; nom: string; date: string }

/** Vrais avis laissés sur Airbnb (extraits recopiés tels quels, avec prénom et mois). */
export default function AvisVoyageurs() {
  const { t } = useTranslation();
  const liste = t('avis.liste', { returnObjects: true }) as Avis[];
  const traduit = t('avis.traduit');

  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-latienne text-4xl md:text-5xl text-warm-brown mb-4">{t('avis.titre')}</h2>
          <p className="flex items-center justify-center gap-2 text-warm-brown text-lg font-semibold">
            <span className="flex" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-5 h-5 text-savoyard fill-current" />
              ))}
            </span>
            {t('avis.note')}
          </p>
          <p className="text-soft-green mt-2">{t('avis.badge')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {liste.map((a, i) => (
            <figure key={i} className="bg-cream p-6 rounded-xl shadow-md">
              <blockquote className="text-warm-brown leading-relaxed">« {a.texte} »</blockquote>
              <figcaption className="mt-4 text-sm text-soft-green">
                <span className="font-semibold text-warm-brown">{a.nom}</span>, {a.date}
                {traduit && <span className="block text-xs mt-0.5">{traduit}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="text-center mt-8">
          <a href={LIEN_AVIS} target="_blank" rel="noopener noreferrer" className="lien inline-flex items-center gap-1.5">
            {t('avis.lien')}
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
