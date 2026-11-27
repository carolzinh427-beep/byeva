import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, TESTIMONIALS } from '../data/content';
import { Star } from 'lucide-react';

export default function TestimonialsSection() {
  const { lang } = useLanguage();
  const t = CONTENT[lang].testimonials;

  return (
    <section id="avaliacoes" className="py-20 sm:py-28 lg:py-32 bg-cream border-t border-border-stone/60">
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

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-ivory border border-border-stone rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:border-charcoal/20 transition-colors"
            >
              <div>
                {/* 5-star rating */}
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#C89B58] text-[#C89B58]"
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="font-serif text-lg text-charcoal leading-relaxed italic">
                  "{item.comment[lang]}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-5 border-t border-border-stone/80 flex items-center justify-between">
                <div>
                  <span className="block font-medium text-sm text-charcoal">
                    {item.author}
                  </span>
                  <span className="block text-xs text-charcoal-muted mt-0.5">
                    {item.location}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-green-soft bg-cream px-2 py-0.5 rounded border border-border-stone/60">
                  {lang === 'pt' ? 'Verificado' : 'Verified'}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
