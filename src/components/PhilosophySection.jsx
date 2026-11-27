import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, COMPANY } from '../data/content';
import { ArrowUpRight } from 'lucide-react';

export default function PhilosophySection() {
  const { lang, whatsappUrl } = useLanguage();
  const t = CONTENT[lang].philosophy;

  return (
    <section id="filosofia" className="py-20 sm:py-28 lg:py-32 bg-cream border-t border-border-stone/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Therapist & Sanctuary Imagery */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-2xl overflow-hidden bg-ivory border border-border-stone shadow-md aspect-[4/5]">
                <img
                  src="/images/therapist.jpg"
                  alt="Eva Carreira Terapeuta no AMA-TE Cartaxo"
                  className="w-full h-full object-cover img-subtle-zoom"
                  loading="lazy"
                />
              </div>

              {/* Discreet Accent Block */}
              <div className="mt-4 px-2 flex justify-between items-center text-xs text-charcoal-muted uppercase tracking-[0.16em]">
                <span>Eva Carreira</span>
                <span>Cartaxo</span>
              </div>
            </div>
          </div>

          {/* Philosophy Text Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
            {/* Direct title with NO tags or badges */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight leading-[1.15]">
              {t.title}
            </h2>

            <div className="mt-6 sm:mt-8 space-y-4 text-base sm:text-lg text-charcoal-muted leading-relaxed font-light">
              <p>{t.paragraph1}</p>
              <p>{t.paragraph2}</p>
            </div>

            {/* Quiet Quality Pillars */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-6 border-t border-border-stone">
              <div className="bg-ivory/80 border border-border-stone/80 rounded-xl p-4">
                <span className="font-serif text-base text-charcoal font-medium block">
                  {t.badge1}
                </span>
                <span className="text-xs text-charcoal-muted mt-1 block">
                  {lang === 'pt' ? 'Adaptação a cada corpo' : 'Tailored to each body'}
                </span>
              </div>

              <div className="bg-ivory/80 border border-border-stone/80 rounded-xl p-4">
                <span className="font-serif text-base text-charcoal font-medium block">
                  {t.badge2}
                </span>
                <span className="text-xs text-charcoal-muted mt-1 block">
                  {lang === 'pt' ? 'Alívio muscular e postural' : 'Muscular & postural relief'}
                </span>
              </div>

              <div className="bg-ivory/80 border border-border-stone/80 rounded-xl p-4">
                <span className="font-serif text-base text-charcoal font-medium block">
                  {t.badge3}
                </span>
                <span className="text-xs text-charcoal-muted mt-1 block">
                  {lang === 'pt' ? 'Privacidade e tranquilidade' : 'Privacy and calm'}
                </span>
              </div>
            </div>

            {/* Direct Contact Action */}
            <div className="mt-8 sm:mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-green-deep hover:text-green-accent transition-colors pb-1 border-b border-green-deep/50 hover:border-green-deep"
              >
                <span>{lang === 'pt' ? 'Conversar com Eva Carreira' : 'Speak with Eva Carreira'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
