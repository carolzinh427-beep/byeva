import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SERVICE_CATEGORIES } from '../data/content';
import { getTreatmentBookingUrl } from '../utils/whatsapp';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';

export default function ServicesSection() {
  const { lang } = useLanguage();
  const t = CONTENT[lang].servicesSection;

  // Real sanctuary photos provided by Eva Carreira
  const categoryImages = [
    {
      src: "/images/sala-massagens-real.jpg",
      alt: "Sala de Massagens Terapêuticas AMA-TE no Cartaxo"
    },
    {
      src: "/images/terapias-buda.jpg",
      alt: "Alinhamento Energético e Terapias Integrativas AMA-TE"
    },
    {
      src: "/images/gabinete-massagem.png",
      alt: "Gabinete de Atendimento e Tratamentos AMA-TE"
    }
  ];

  return (
    <section id="servicos" className="py-20 sm:py-28 lg:py-32 bg-ivory border-t border-border-stone/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header with Direct Title (NO tags, NO badges) */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-muted leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Major Category Pillars with Real Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICE_CATEGORIES.map((cat, idx) => {
            const bookingUrl = getTreatmentBookingUrl(cat.title[lang], lang);
            const imageInfo = categoryImages[idx] || categoryImages[0];

            return (
              <div
                key={cat.id}
                className="group flex flex-col justify-between bg-cream rounded-2xl overflow-hidden border border-border-stone hover:border-charcoal/20 transition-all duration-300 shadow-sm"
              >
                <div>
                  {/* Real Sanctuary Image Header */}
                  <div className="relative aspect-[16/11] overflow-hidden bg-sand">
                    <img
                      src={imageInfo.src}
                      alt={imageInfo.alt}
                      className="w-full h-full object-cover img-subtle-zoom"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-ivory/95 backdrop-blur-sm text-charcoal px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider border border-border-stone shadow-sm">
                      0{idx + 1}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7">
                    <h3 className="font-serif text-2xl text-charcoal font-medium leading-snug">
                      {cat.title[lang]}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-charcoal-muted font-light leading-relaxed">
                      {cat.intro[lang]}
                    </p>

                    {/* Services Bullet List */}
                    <div className="mt-6 pt-5 border-t border-border-stone/80 space-y-2.5">
                      {cat.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-charcoal font-normal">
                          <Check className="w-3.5 h-3.5 text-green-deep shrink-0 mt-0.5" />
                          <span>{item[lang]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Booking CTA */}
                <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2">
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 py-3 px-5 bg-ivory hover:bg-green-deep text-charcoal hover:text-ivory border border-border-stone hover:border-green-deep rounded-xl text-xs uppercase tracking-[0.18em] font-medium transition-all shadow-sm active:scale-[0.98]"
                  >
                    <span>{t.bookService}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Real Sanctuary Detail Strip */}
        <div className="mt-12 sm:mt-16 bg-cream rounded-2xl p-6 sm:p-8 border border-border-stone flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-border-stone">
              <img
                src="/images/espaco-zen-mandala.jpg"
                alt="Espaço Zen AMA-TE Cartaxo"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl text-charcoal font-medium block">
                {lang === 'pt' ? 'O Nosso Espaço no Cartaxo' : 'Our Sanctuary in Cartaxo'}
              </span>
              <p className="text-xs sm:text-sm text-charcoal-muted mt-1 font-light">
                {lang === 'pt'
                  ? 'Ambiente seguro, privado e acolhedor preparado com amor para cada sessão.'
                  : 'Safe, private, and comforting space prepared with care for every appointment.'}
              </p>
            </div>
          </div>
          <span className="text-xs uppercase tracking-[0.18em] font-medium text-green-deep font-mono shrink-0">
            Cartaxo · Rua Velha 37
          </span>
        </div>

      </div>
    </section>
  );
}
