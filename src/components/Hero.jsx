import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, COMPANY } from '../data/content';
import { ArrowUpRight, Heart } from 'lucide-react';

export default function Hero() {
  const { lang, whatsappUrl } = useLanguage();
  const t = CONTENT[lang].hero;

  return (
    <section className="relative min-h-[92vh] flex items-center bg-[#09120C] overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-36 lg:pb-32">
      
      {/* Background Massage Image with Dark Green Almost Black Lateral Shadow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Massage Photo positioned on the right */}
        <div 
          className="absolute inset-y-0 right-0 w-full lg:w-3/5 bg-cover bg-center bg-no-repeat opacity-80 lg:opacity-90 transition-opacity duration-1000"
          style={{ backgroundImage: `url('/images/hero-massage.jpg')` }}
        />

        {/* Sombreamento no Hero: Verde Escuro Quase Preto da Esquerda pra Direita */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09120C] via-[#09120C]/95 lg:via-[#09120C]/85 to-transparent"></div>
        
        {/* Mobile vertical blend so the text remains 100% luminous on dark background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09120C] via-transparent to-[#09120C]/70 lg:hidden"></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-2xl lg:max-w-xl flex flex-col items-start">
          
          {/* Brand Motto with Heart Accent */}
          <div className="inline-flex items-center space-x-2.5 text-[#88C4A6] text-xs sm:text-sm font-sans uppercase tracking-[0.25em] font-medium mb-4 sm:mb-5 bg-[#14241B]/70 border border-[#234232]/80 px-4 py-1.5 rounded-full backdrop-blur-sm">
            <span>{t.motto}</span>
            <Heart className="w-3.5 h-3.5 fill-[#88C4A6] text-[#88C4A6]" />
          </div>

          {/* Direct Title in Modern Sans-Serif (Qogee Style) */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] leading-[1.08] text-ivory font-semibold tracking-tight">
            {t.title}
          </h1>

          {/* Action CTAs */}
          <div className="mt-8 sm:mt-11 flex flex-col xs:flex-row items-stretch xs:items-center gap-3.5 w-full xs:w-auto">
            {/* Primary WhatsApp CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-ivory text-[#09120C] rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-cream hover:shadow-[0_8px_30px_rgba(253,251,247,0.2)] active:scale-[0.98] transition-all"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </a>

            {/* Secondary Navigation CTA */}
            <a
              href="#servicos"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-ivory/30 text-ivory rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-ivory/10 hover:border-ivory active:scale-[0.98] transition-all backdrop-blur-xs"
            >
              <span>{t.ctaSecondary}</span>
            </a>
          </div>

          {/* Value Highlights */}
          <div className="mt-12 sm:mt-16 pt-7 border-t border-ivory/15 flex flex-wrap items-center gap-y-2.5 gap-x-6 text-xs text-ivory/70 uppercase tracking-[0.18em] font-mono">
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#88C4A6] mr-2"></span>
              {COMPANY.location.shortAddress}
            </span>
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#88C4A6] mr-2"></span>
              {COMPANY.hours[lang]}
            </span>
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#88C4A6] mr-2"></span>
              {lang === 'pt' ? 'Conceito Integrativo' : 'Integrative Concept'}
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}
