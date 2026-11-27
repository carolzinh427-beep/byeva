import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/content';
import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const { lang, whatsappUrl } = useLanguage();
  const t = CONTENT[lang].hero;

  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-32 bg-ivory overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            {/* Direct title with NO tags or badges */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] leading-[1.08] text-charcoal font-normal tracking-tight">
              {t.title}
            </h1>

            <p className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl text-charcoal-muted leading-relaxed font-light max-w-xl">
              {t.subtitle}
            </p>

            {/* CTAs */}
            <div className="mt-8 sm:mt-10 flex flex-col xs:flex-row items-stretch xs:items-center gap-4 w-full xs:w-auto">
              {/* Primary WhatsApp CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-green-deep text-ivory rounded-full text-xs sm:text-sm uppercase tracking-[0.2em] font-medium hover:bg-green-accent active:scale-[0.98] transition-all shadow-sm"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </a>

              {/* Secondary Navigation CTA */}
              <a
                href="#tratamentos"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-border-stone text-charcoal rounded-full text-xs sm:text-sm uppercase tracking-[0.2em] font-medium hover:bg-cream hover:border-charcoal/30 active:scale-[0.98] transition-all"
              >
                <span>{t.ctaSecondary}</span>
              </a>
            </div>

            {/* Subtle Location & Brand Notice */}
            <div className="mt-10 sm:mt-12 pt-6 border-t border-border-stone/80 flex items-center gap-6 text-xs text-charcoal-muted uppercase tracking-[0.18em]">
              <span>Cartaxo, Portugal</span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-deep/30"></span>
              <span>Marcações Privadas</span>
            </div>
          </div>

          {/* Hero Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Solid Frame with Real Photography */}
              <div className="relative rounded-2xl overflow-hidden bg-cream border border-border-stone shadow-[0_12px_40px_rgba(26,41,34,0.06)] aspect-[4/5] sm:aspect-[3/4]">
                <img
                  src="/images/hero-candlelit-sanctuary.jpg"
                  alt="AMA-TE by Eva Carreira Espaço de Bem-Estar no Cartaxo"
                  className="w-full h-full object-cover img-subtle-zoom"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              {/* Subtle Floating Caption Card */}
              <div className="absolute -bottom-4 -left-3 sm:-bottom-6 sm:-left-6 bg-cream/95 backdrop-blur-sm border border-border-stone px-5 py-3.5 rounded-xl shadow-md max-w-[240px]">
                <p className="font-serif text-sm text-charcoal font-medium italic">
                  "O corpo encontra a calma quando o toque é consciente."
                </p>
                <p className="text-[10px] text-charcoal-subtle uppercase tracking-wider mt-1">
                  Eva Carreira
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
