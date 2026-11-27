import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, COMPANY } from '../data/content';
import { ArrowUpRight, Heart, Sparkles } from 'lucide-react';

export default function Hero() {
  const { lang, whatsappUrl } = useLanguage();
  const t = CONTENT[lang].hero;

  return (
    <section className="relative min-h-[90vh] flex items-center bg-ivory overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-32 lg:pb-28">
      
      {/* Background Massage Image with Lateral Fade Shadow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Massage Photo positioned on the right */}
        <div 
          className="absolute inset-y-0 right-0 w-full lg:w-3/5 bg-cover bg-center bg-no-repeat opacity-85 lg:opacity-95"
          style={{ backgroundImage: `url('/images/hero-massage.jpg')` }}
        />

        {/* Lateral Fade Shadow (Sombra Fade Lateral)
            Blends seamlessly from solid Ivory (#FDFBF7) on the left to reveal the massage therapy on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/95 lg:via-ivory/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-ivory/60 lg:hidden"></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-2xl lg:max-w-xl flex flex-col items-start">
          
          {/* Brand Motto with Heart Accent */}
          <div className="inline-flex items-center space-x-2 text-green-deep font-serif italic text-lg sm:text-xl font-normal mb-3 sm:mb-4">
            <span>"{t.motto}"</span>
            <Heart className="w-4 h-4 fill-warm-terracotta/40 text-warm-terracotta inline" />
          </div>

          {/* Direct Title without decorative tags or badges */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.8rem] leading-[1.12] text-charcoal font-normal tracking-tight">
            {t.title}
          </h1>

          {/* Subtitle */}
          <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-charcoal-muted leading-relaxed font-light">
            {t.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col xs:flex-row items-stretch xs:items-center gap-3.5 w-full xs:w-auto">
            {/* Primary WhatsApp CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 bg-green-deep text-ivory rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-green-accent active:scale-[0.98] transition-all shadow-sm"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </a>

            {/* Secondary Navigation CTA */}
            <a
              href="#servicos"
              className="inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 bg-cream/90 border border-border-stone text-charcoal rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-ivory hover:border-charcoal/30 active:scale-[0.98] transition-all"
            >
              <span>{t.ctaSecondary}</span>
            </a>
          </div>

          {/* Value Highlights */}
          <div className="mt-10 sm:mt-12 pt-6 border-t border-border-stone/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-charcoal-muted uppercase tracking-[0.16em]">
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-green-deep mr-2"></span>
              {COMPANY.location.shortAddress}
            </span>
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-green-deep mr-2"></span>
              {COMPANY.hours[lang]}
            </span>
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-green-deep mr-2"></span>
              {lang === 'pt' ? 'Conceito Integrativo' : 'Integrative Concept'}
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}
