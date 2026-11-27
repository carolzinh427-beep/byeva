import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, PILLARS, COMPANY } from '../data/content';
import { Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function ExperienceSection() {
  const { lang, whatsappUrl } = useLanguage();
  const t = CONTENT[lang].experience;

  const pillarIcons = [
    <Sparkles className="w-5 h-5 text-ivory/80" />,
    <HeartHandshake className="w-5 h-5 text-ivory/80" />,
    <ShieldCheck className="w-5 h-5 text-ivory/80" />
  ];

  return (
    <section id="experiencia" className="py-20 sm:py-28 lg:py-32 bg-green-deep text-ivory">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Header with Direct Title (NO tags, NO badges) */}
        <div className="max-w-2xl mb-14 sm:mb-18">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-ivory">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ivory/70 leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar.id}
              className="bg-green-dark border border-border-dark rounded-2xl p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-green-accent flex items-center justify-center mb-6">
                  {pillarIcons[index]}
                </div>

                <h3 className="font-serif text-2xl text-ivory font-medium leading-snug">
                  {pillar.title[lang]}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-ivory/75 leading-relaxed font-light">
                  {pillar.description[lang]}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-border-dark/60 text-[11px] text-ivory/50 uppercase tracking-[0.2em]">
                {COMPANY.location.shortAddress}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
