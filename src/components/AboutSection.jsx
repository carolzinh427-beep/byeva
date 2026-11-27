import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, REASONS_TO_CHOOSE } from '../data/content';
import { ArrowUpRight, CheckCircle2, Heart } from 'lucide-react';

export default function AboutSection() {
  const { lang, whatsappUrl } = useLanguage();
  const t = CONTENT[lang].about;

  return (
    <section id="sobre" className="py-20 sm:py-28 lg:py-32 bg-cream border-t border-border-stone/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Authentic Dual Photo Composition of Eva Carreira */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Close-up Portrait in Professional Uniform */}
              <div className="relative rounded-2xl overflow-hidden bg-ivory border border-border-stone shadow-md aspect-[3/4] sm:aspect-[4/5] z-10">
                <img
                  src="/images/eva-carreira-retrato.png"
                  alt="Eva Carreira Terapeuta e Fundadora da AMA-TE no Cartaxo"
                  className="w-full h-full object-cover img-subtle-zoom"
                  loading="lazy"
                />
              </div>

              {/* Secondary Inset Photo on the Sanctuary Swing */}
              <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-6 w-32 sm:w-44 aspect-[3/4] rounded-xl overflow-hidden border-2 border-cream shadow-xl z-20 bg-ivory hidden xs:block">
                <img
                  src="/images/eva-carreira.jpg"
                  alt="Eva Carreira no espaço AMA-TE Cartaxo"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Photo Caption */}
              <div className="mt-4 px-1 flex justify-between items-center text-xs text-charcoal-muted uppercase tracking-[0.16em]">
                <span className="font-medium text-charcoal flex items-center gap-1.5">
                  <span>Eva Carreira</span>
                  <Heart className="w-3 h-3 text-warm-terracotta fill-warm-terracotta/40" />
                </span>
                <span>Cartaxo, Portugal</span>
              </div>
            </div>
          </div>

          {/* About Text Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
            
            {/* Direct Title without decorative tags or badges */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight leading-[1.14]">
              {t.title}
            </h2>

            <div className="mt-6 sm:mt-7 space-y-4 text-sm sm:text-base lg:text-lg text-charcoal-muted leading-relaxed font-light">
              <p>{t.paragraph1}</p>
              <p>{t.paragraph2}</p>
            </div>

            {/* Core Motto Callout */}
            <div className="mt-6 p-4 sm:p-5 bg-ivory border-l-2 border-green-deep rounded-r-xl w-full shadow-sm">
              <p className="font-serif text-lg sm:text-xl text-green-deep font-normal italic">
                "{t.finalQuote}"
              </p>
            </div>

            {/* Why Choose AMA-TE Highlights (Hidden on Mobile) */}
            <div className="hidden md:block mt-8 space-y-2.5 w-full">
              <span className="text-xs uppercase tracking-[0.2em] font-medium text-charcoal block mb-3">
                {lang === 'pt' ? 'Porquê escolher o AMA-TE?' : 'Why choose AMA-TE?'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {REASONS_TO_CHOOSE.map((reason, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-charcoal-muted font-light">
                    <CheckCircle2 className="w-4 h-4 text-green-deep shrink-0 mt-0.5" />
                    <span>{reason[lang]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Link */}
            <div className="mt-8 sm:mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-green-deep hover:text-green-accent transition-colors pb-1 border-b border-green-deep/50 hover:border-green-deep"
              >
                <span>{lang === 'pt' ? 'Conversar com Eva Carreira no WhatsApp' : 'Speak with Eva Carreira on WhatsApp'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
