import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, FIVE_PILLARS } from '../data/content';
import { Heart, Scale, Zap, Sparkles, RefreshCw } from 'lucide-react';

export default function PillarsSection() {
  const { lang } = useLanguage();
  const t = CONTENT[lang].pillarsSection;

  const pillarIcons = [
    <Sparkles className="w-5 h-5 text-ivory/80" />,
    <Scale className="w-5 h-5 text-ivory/80" />,
    <Zap className="w-5 h-5 text-ivory/80" />,
    <Heart className="w-5 h-5 text-ivory/80" />,
    <RefreshCw className="w-5 h-5 text-ivory/80" />
  ];

  return (
    <section id="pilares" className="py-20 sm:py-28 lg:py-32 bg-green-deep text-ivory">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header with Direct Title (NO tags, NO badges) */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-ivory">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ivory/70 leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
          {FIVE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="bg-green-dark border border-border-dark rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-ivory/30 transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-green-accent flex items-center justify-center mb-5">
                  {pillarIcons[idx]}
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-ivory font-medium tracking-wide">
                  {pillar.name[lang]}
                </h3>

                <span className="block text-xs text-ivory/60 mt-1 font-mono uppercase tracking-wider">
                  {pillar.subtitle[lang]}
                </span>

                <p className="mt-4 text-xs sm:text-sm text-ivory/75 leading-relaxed font-light">
                  {pillar.description[lang]}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border-dark/60 text-[10px] text-ivory/40 uppercase tracking-widest font-mono">
                AMA-TE · {idx + 1} / 5
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
