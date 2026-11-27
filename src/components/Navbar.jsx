import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, COMPANY } from '../data/content';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const { lang, setLang, whatsappUrl } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = CONTENT[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-cream/92 backdrop-blur-md border-b border-border-stone/70 py-2.5 sm:py-3 shadow-[0_4px_20px_rgba(26,41,34,0.04)]'
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          
          {/* Logo ao lado sem fundo na navbar */}
          <a
            href="#"
            className="group flex items-center space-x-3 focus:outline-none"
            aria-label="AMA-TE by Eva Carreira - Página Inicial"
          >
            {/* Logo image with transparent background */}
            <img
              src="/images/logo-amate-transparent.png"
              alt="AMA-TE by Eva Carreira"
              className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-medium tracking-[0.14em] text-green-deep transition-colors">
                AMA-TE
              </span>
              <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] text-charcoal-muted -mt-0.5">
                by Eva Carreira
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-[12px] uppercase tracking-[0.16em] font-medium text-charcoal/80">
            <a
              href="#sobre"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.about}
            </a>
            <a
              href="#pilares"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.pillars}
            </a>
            <a
              href="#servicos"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.services}
            </a>
            <a
              href="#chas"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.teas}
            </a>
            <a
              href="#contactos"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.contact}
            </a>
          </nav>

          {/* Right side: Language Selector + Book CTA */}
          <div className="hidden sm:flex items-center space-x-5">
            {/* Discrete PT | EN Selector */}
            <div className="flex items-center space-x-1.5 text-xs font-medium tracking-wider text-charcoal/70 bg-cream/70 border border-border-stone px-2.5 py-1 rounded-full">
              <button
                onClick={() => setLang('pt')}
                className={`transition-colors px-1 py-0.5 rounded ${
                  lang === 'pt'
                    ? 'text-green-deep font-semibold'
                    : 'text-charcoal-subtle hover:text-charcoal'
                }`}
                aria-label="Mudar para Português"
              >
                PT
              </button>
              <span className="text-border-stone font-light">|</span>
              <button
                onClick={() => setLang('en')}
                className={`transition-colors px-1 py-0.5 rounded ${
                  lang === 'en'
                    ? 'text-green-deep font-semibold'
                    : 'text-charcoal-subtle hover:text-charcoal'
                }`}
                aria-label="Switch to English"
              >
                EN
              </button>
            </div>

            {/* "Marcar" Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-xs uppercase tracking-[0.2em] font-medium px-5 py-2.5 bg-green-deep text-ivory rounded-full hover:bg-green-accent active:scale-[0.98] transition-all shadow-sm"
            >
              <span>{t.book}</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 opacity-80" />
            </a>
          </div>

          {/* Mobile Right Controls: Language Selector + Hamburger */}
          <div className="flex sm:hidden items-center space-x-3">
            <div className="flex items-center space-x-1 text-[11px] font-medium tracking-wider text-charcoal/80 bg-cream/90 border border-border-stone px-2 py-0.5 rounded-full">
              <button
                onClick={() => setLang('pt')}
                className={`px-1 py-0.5 ${lang === 'pt' ? 'text-green-deep font-bold' : 'text-charcoal-subtle'}`}
              >
                PT
              </button>
              <span className="text-border-stone">|</span>
              <button
                onClick={() => setLang('en')}
                className={`px-1 py-0.5 ${lang === 'en' ? 'text-green-deep font-bold' : 'text-charcoal-subtle'}`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -mr-2 text-charcoal focus:outline-none"
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.5]" />
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-cream flex flex-col justify-between pt-24 pb-8 px-6 sm:hidden animate-in fade-in duration-300 overflow-y-auto">
          <div className="flex flex-col space-y-5 pt-4">
            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.about}
            </a>
            <a
              href="#pilares"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.pillars}
            </a>
            <a
              href="#servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.services}
            </a>
            <a
              href="#chas"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.teas}
            </a>
            <a
              href="#contactos"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.contact}
            </a>
          </div>

          <div className="flex flex-col space-y-4 pt-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center space-x-2 bg-green-deep text-ivory py-4 rounded-xl text-xs uppercase tracking-[0.18em] font-medium active:scale-[0.98] transition-all"
            >
              <span>{t.book} (WhatsApp)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="text-center text-xs text-charcoal-muted tracking-wider">
              <p>{COMPANY.location.shortAddress}</p>
              <p className="mt-1 font-mono">{COMPANY.contact.displayPhone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
