import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, FIVE_PILLARS } from '../data/content';
import { Heart, Scale, Zap, Sparkles, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PillarsSection() {
  const { lang } = useLanguage();
  const t = CONTENT[lang].pillarsSection;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const pillarIcons = [
    <Sparkles className="w-6 h-6 text-ivory/90" />,
    <Scale className="w-6 h-6 text-ivory/90" />,
    <Zap className="w-6 h-6 text-ivory/90" />,
    <Heart className="w-6 h-6 text-ivory/90" />,
    <RefreshCw className="w-6 h-6 text-ivory/90" />
  ];

  // Automatic lateral transition every 5 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % FIVE_PILLARS.length);
    }, 4800);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? FIVE_PILLARS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % FIVE_PILLARS.length);
  };

  // Touch Swipe handlers for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) {
      handleNext();
    } else if (diff < -40) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  const currentPillar = FIVE_PILLARS[currentIndex];

  return (
    <section 
      id="pilares" 
      className="py-20 sm:py-28 lg:py-32 bg-green-deep text-ivory overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        
        {/* Section Header with Direct Title */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-ivory">
            {t.title}
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-ivory/70 leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>

        {/* Carousel Container: Wide Horizontal Format, One at a Time */}
        <div className="relative">
          
          {/* Main Card with Lateral Slide / Smooth Transition */}
          <div 
            className="w-full bg-green-dark border border-border-dark rounded-3xl p-7 sm:p-12 shadow-2xl relative transition-all duration-700 ease-out flex flex-col justify-between min-h-[300px] sm:min-h-[320px]"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div>
              <div className="flex items-center justify-between mb-6 sm:mb-8">
                {/* Icon in Accent Badge */}
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-green-accent flex items-center justify-center shadow-inner">
                  {pillarIcons[currentIndex]}
                </div>

                {/* Counter Badge */}
                <span className="text-xs uppercase font-mono tracking-widest text-ivory/50 bg-green-deep/60 px-3 py-1 rounded-full border border-border-dark">
                  0{currentIndex + 1} / 0{FIVE_PILLARS.length}
                </span>
              </div>

              {/* Title with generous horizontal space (No overflow) */}
              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory font-normal tracking-wide break-words">
                {currentPillar.name[lang]}
              </h3>

              {/* Subtitle / Focus */}
              <span className="block text-xs sm:text-sm text-ivory/70 mt-2 font-mono uppercase tracking-widest">
                {currentPillar.subtitle[lang]}
              </span>

              {/* Description */}
              <p className="mt-5 sm:mt-6 text-base sm:text-lg text-ivory/85 leading-relaxed font-light max-w-2xl">
                {currentPillar.description[lang]}
              </p>
            </div>

            {/* Bottom Brand Stamp */}
            <div className="mt-8 pt-5 border-t border-border-dark/70 flex items-center justify-between text-xs text-ivory/40 uppercase tracking-widest font-mono">
              <span>AMA-TE · Cartaxo</span>
              <span className="text-[11px] font-sans lowercase text-ivory/50">
                {lang === 'pt' ? 'transição automática' : 'auto transition'}
              </span>
            </div>
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            aria-label="Pilar anterior"
            className="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-green-accent border border-border-dark text-ivory items-center justify-center hover:bg-ivory hover:text-green-deep transition-all shadow-lg active:scale-95 z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            aria-label="Próximo pilar"
            className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-green-accent border border-border-dark text-ivory items-center justify-center hover:bg-ivory hover:text-green-deep transition-all shadow-lg active:scale-95 z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

        {/* Interactive Indicators / Pagination Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {FIVE_PILLARS.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all duration-300 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase font-mono ${
                currentIndex === idx
                  ? 'bg-ivory text-green-deep shadow-md font-bold'
                  : 'bg-green-dark text-ivory/50 hover:text-ivory border border-border-dark'
              }`}
            >
              {p.name[lang]}
            </button>
          ))}
        </div>

        {/* Mobile Navigation Arrows */}
        <div className="flex sm:hidden items-center justify-center space-x-4 mt-6">
          <button
            onClick={handlePrev}
            aria-label="Pilar anterior"
            className="px-4 py-2 rounded-xl bg-green-dark border border-border-dark text-ivory flex items-center space-x-1 text-xs"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{lang === 'pt' ? 'Anterior' : 'Prev'}</span>
          </button>
          <button
            onClick={handleNext}
            aria-label="Próximo pilar"
            className="px-4 py-2 rounded-xl bg-green-dark border border-border-dark text-ivory flex items-center space-x-1 text-xs"
          >
            <span>{lang === 'pt' ? 'Seguinte' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
