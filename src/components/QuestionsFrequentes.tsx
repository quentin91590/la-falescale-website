import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Question { q: string; r: string }

/** Questions fréquentes : uniquement des informations déjà données ailleurs sur le site. */
export default function QuestionsFrequentes() {
  const { t } = useTranslation();
  const liste = t('faq.liste', { returnObjects: true }) as Question[];

  return (
    <section id="questions" className="py-16 bg-soft-green/10 scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h2 className="font-latienne text-4xl text-warm-brown mb-8 text-center">{t('faq.titre')}</h2>
        <div className="space-y-3">
          {liste.map((item, i) => (
            <details key={i} className="group bg-cream rounded-xl shadow-md">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 min-h-[44px] font-semibold text-warm-brown [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="w-5 h-5 text-savoyard flex-shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 -mt-1 text-soft-green leading-relaxed">{item.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
