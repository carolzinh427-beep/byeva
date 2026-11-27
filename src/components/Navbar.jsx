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
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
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
            ? 'bg-cream/92 backdrop-blur-md border-b border-border-stone/70 py-3 shadow-[0_4px_20px_rgba(26,41,34,0.04)]'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logo on the left */}
          <a
            href="#"
            className="group flex flex-col items-start focus:outline-none"
            aria-label="AMA-TE by Eva Carreira - Página Inicial"
          >
            <span className="font-serif text-2xl sm:text-3xl font-medium tracking-[0.18em] text-charcoal transition-colors group-hover:text-green-deep">
              AMA-TE
            </span>
            <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.25em] text-charcoal-muted group-hover:text-green-soft -mt-0.5">
              by Eva Carreira
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-[13px] uppercase tracking-[0.18em] font-medium text-charcoal/80">
            <a
              href="#tratamentos"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.treatments}
            </a>
            <a
              href="#filosofia"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.philosophy}
            </a>
            <a
              href="#experiencia"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.experience}
            </a>
            <a
              href="#avaliacoes"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.testimonials}
            </a>
            <a
              href="#contactos"
              className="hover:text-green-deep transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-green-deep hover:after:w-full after:transition-all"
            >
              {t.contact}
            </a>
          </nav>

          {/* Right side: Language Selector + Book CTA */}
          <div className="hidden sm:flex items-center space-x-6">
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
            {/* Discrete PT | EN on mobile */}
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

            {/* Mobile Menu Toggle Button */}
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

      {/* Mobile Menu Drawer (Minimalist & Solid) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-cream flex flex-col justify-between pt-24 pb-8 px-6 sm:hidden animate-in fade-in duration-300 overflow-y-auto"
        >
          <div className="flex flex-col space-y-6 pt-4">
            <a
              href="#tratamentos"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.treatments}
            </a>
            <a
              href="#filosofia"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.philosophy}
            </a>
            <a
              href="#experiencia"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.experience}
            </a>
            <a
              href="#avaliacoes"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.testimonials}
            </a>
            <a
              href="#contactos"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-charcoal hover:text-green-deep transition-colors py-2 border-b border-border-stone/60"
            >
              {t.contact}
            </a>
          </div>

          <div className="flex flex-col space-y-5 pt-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center space-x-2 bg-green-deep text-ivory py-4 rounded-xl text-sm uppercase tracking-[0.18em] font-medium active:scale-[0.98] transition-all"
            >
              <span>{t.book} (WhatsApp)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="text-center text-xs text-charcoal-muted tracking-wider">
              <p>{COMPANY.location.shortAddress}</p>
              <p className="mt-1 font-mono">{COMPANY.contact.phone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
