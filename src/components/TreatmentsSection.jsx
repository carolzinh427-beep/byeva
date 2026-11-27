import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, TREATMENTS } from '../data/content';
import { getTreatmentBookingUrl } from '../utils/whatsapp';
import { ArrowUpRight, Clock } from 'lucide-react';

export default function TreatmentsSection() {
  const { lang } = useLanguage();
  const t = CONTENT[lang].treatments;

  return (
    <section id="tratamentos" className="py-20 sm:py-28 lg:py-32 bg-ivory border-t border-border-stone/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header: Direct Title (NO tags, NO badges) */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-muted leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {TREATMENTS.map((treatment) => {
            const bookingUrl = getTreatmentBookingUrl(treatment.name[lang], lang);

            return (
              <div
                key={treatment.id}
                className="group flex flex-col justify-between bg-cream rounded-2xl overflow-hidden border border-border-stone hover:border-charcoal/20 transition-all duration-300 shadow-sm"
              >
                <div>
                  {/* Real Image with Aspect Ratio */}
                  <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-sand">
                    <img
                      src={treatment.image}
                      alt={treatment.name[lang]}
                      className="w-full h-full object-cover img-subtle-zoom"
                      loading="lazy"
                    />
                    
                    {/* Duration Badge */}
                    <div className="absolute top-4 right-4 bg-ivory/95 backdrop-blur-sm text-charcoal px-3 py-1 rounded-full text-xs font-mono font-medium tracking-tight border border-border-stone shadow-sm flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-green-deep" />
                      <span>{treatment.duration}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8">
                    <h3 className="font-serif text-2xl sm:text-[1.65rem] text-charcoal font-medium leading-snug">
                      {treatment.name[lang]}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-charcoal-muted font-light leading-relaxed">
                      {treatment.description[lang]}
                    </p>

                    {/* Highlights */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {treatment.highlights[lang].map((highlight, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-ivory border border-border-stone/80 text-charcoal-muted px-2.5 py-1 rounded-md"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2">
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 py-3 px-5 bg-ivory hover:bg-green-deep text-charcoal hover:text-ivory border border-border-stone hover:border-green-deep rounded-xl text-xs uppercase tracking-[0.18em] font-medium transition-all shadow-sm active:scale-[0.98]"
                  >
                    <span>{t.bookTreatment}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
