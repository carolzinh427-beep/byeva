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
            ? 'bg-cream/95 backdrop-blur-md border-b border-border-stone/70 py-2.5 sm:py-3 shadow-[0_4px_20px_rgba(26,41,34,0.06)]'
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          
          {/* Logo oficial do coração verde (sem fundo) + Tipografia Moderna */}
          <a
            href="#"
            className="group flex items-center space-x-3 focus:outline-none"
            aria-label="AMA-TE by Eva Carreira - Página Inicial"
          >
            {/* Emblema do coração verde sem fundo */}
            <img
              src="/images/logo-coracao-transparente.png"
              alt="Logótipo AMA-TE Coração Verde"
              className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-110 drop-shadow-sm"
            />
            <div className="flex flex-col">
              <span 
                className={`font-heading text-xl sm:text-2xl font-semibold tracking-[0.12em] transition-colors ${
                  isScrolled ? 'text-[#1F3F2E] group-hover:text-[#142A1E]' : 'text-ivory group-hover:text-[#A8D5BD]'
                }`}
              >
                AMA-TE
              </span>
              <span 
                className={`text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] -mt-0.5 font-medium transition-colors ${
                  isScrolled ? 'text-[#3D7056]' : 'text-[#A8D5BD]'
                }`}
              >
                by Eva Carreira
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links: Perfeitamente visíveis em ambos os estados */}
          <nav 
            className={`hidden lg:flex items-center space-x-7 text-[12px] uppercase tracking-[0.18em] font-medium transition-colors ${
              isScrolled ? 'text-[#2D5A43]' : 'text-ivory/90'
            }`}
          >
            <a
              href="#sobre"
              className={`transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all ${
                isScrolled ? 'hover:text-[#183526] after:bg-[#2D5A43]' : 'hover:text-[#A8D5BD] after:bg-[#A8D5BD]'
              }`}
            >
              {t.about}
            </a>
            <a
              href="#pilares"
              className={`transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all ${
                isScrolled ? 'hover:text-[#183526] after:bg-[#2D5A43]' : 'hover:text-[#A8D5BD] after:bg-[#A8D5BD]'
              }`}
            >
              {t.pillars}
            </a>
            <a
              href="#servicos"
              className={`transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all ${
                isScrolled ? 'hover:text-[#183526] after:bg-[#2D5A43]' : 'hover:text-[#A8D5BD] after:bg-[#A8D5BD]'
              }`}
            >
              {t.services}
            </a>
            <a
              href="#chas"
              className={`transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all ${
                isScrolled ? 'hover:text-[#183526] after:bg-[#2D5A43]' : 'hover:text-[#A8D5BD] after:bg-[#A8D5BD]'
              }`}
            >
              {t.teas}
            </a>
            <a
              href="#contactos"
              className={`transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all ${
                isScrolled ? 'hover:text-[#183526] after:bg-[#2D5A43]' : 'hover:text-[#A8D5BD] after:bg-[#A8D5BD]'
              }`}
            >
              {t.contact}
            </a>
          </nav>

          {/* Right side: Language Selector + Book CTA */}
          <div className="hidden sm:flex items-center space-x-5">
            {/* Discrete PT | EN Selector */}
            <div 
              className={`flex items-center space-x-1.5 text-xs font-semibold tracking-wider px-2.5 py-1 rounded-full border transition-all ${
                isScrolled 
                  ? 'text-[#2D5A43] bg-cream/80 border-border-stone shadow-sm' 
                  : 'text-ivory bg-[#14241B]/60 border-[#234232] backdrop-blur-sm'
              }`}
            >
              <button
                onClick={() => setLang('pt')}
                className={`transition-colors px-1 py-0.5 rounded ${
                  lang === 'pt'
                    ? isScrolled ? 'text-[#183526] font-bold underline decoration-[#2D5A43]' : 'text-ivory font-bold underline decoration-[#A8D5BD]'
                    : isScrolled ? 'text-[#3D7056] hover:text-[#183526]' : 'text-ivory/60 hover:text-ivory'
                }`}
                aria-label="Mudar para Português"
              >
                PT
              </button>
              <span className={isScrolled ? 'text-border-stone font-light' : 'text-ivory/30'}>|</span>
              <button
                onClick={() => setLang('en')}
                className={`transition-colors px-1 py-0.5 rounded ${
                  lang === 'en'
                    ? isScrolled ? 'text-[#183526] font-bold underline decoration-[#2D5A43]' : 'text-ivory font-bold underline decoration-[#A8D5BD]'
                    : isScrolled ? 'text-[#3D7056] hover:text-[#183526]' : 'text-ivory/60 hover:text-ivory'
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
              className={`inline-flex items-center justify-center text-xs uppercase tracking-[0.2em] font-medium px-5 py-2.5 rounded-full active:scale-[0.98] transition-all shadow-sm ${
                isScrolled
                  ? 'bg-[#20362B] text-ivory hover:bg-[#15241D]'
                  : 'bg-ivory text-[#09120C] hover:bg-cream hover:shadow-md'
              }`}
            >
              <span>{t.book}</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 opacity-90" />
            </a>
          </div>

          {/* Mobile Right Controls: Language Selector + Hamburger */}
          <div className="flex sm:hidden items-center space-x-3">
            <div 
              className={`flex items-center space-x-1 text-[11px] font-semibold tracking-wider px-2 py-0.5 rounded-full border ${
                isScrolled
                  ? 'text-[#2D5A43] bg-cream/90 border-border-stone'
                  : 'text-ivory bg-[#14241B]/70 border-[#234232]'
              }`}
            >
              <button
                onClick={() => setLang('pt')}
                className={`px-1 py-0.5 ${lang === 'pt' ? (isScrolled ? 'text-[#183526] font-bold' : 'text-ivory font-bold') : 'opacity-60'}`}
              >
                PT
              </button>
              <span className="opacity-40">|</span>
              <button
                onClick={() => setLang('en')}
                className={`px-1 py-0.5 ${lang === 'en' ? (isScrolled ? 'text-[#183526] font-bold' : 'text-ivory font-bold') : 'opacity-60'}`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 -mr-2 focus:outline-none transition-colors ${
                isScrolled ? 'text-[#2D5A43]' : 'text-ivory'
              }`}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[2]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[2]" />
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
              className="font-heading text-2xl text-[#2D5A43] hover:text-[#183526] font-semibold transition-colors py-2 border-b border-border-stone/60"
            >
              {t.about}
            </a>
            <a
              href="#pilares"
              onClick={() => setMobileMenuOpen(false)}
              className="font-heading text-2xl text-[#2D5A43] hover:text-[#183526] font-semibold transition-colors py-2 border-b border-border-stone/60"
            >
              {t.pillars}
            </a>
            <a
              href="#servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="font-heading text-2xl text-[#2D5A43] hover:text-[#183526] font-semibold transition-colors py-2 border-b border-border-stone/60"
            >
              {t.services}
            </a>
            <a
              href="#chas"
              onClick={() => setMobileMenuOpen(false)}
              className="font-heading text-2xl text-[#2D5A43] hover:text-[#183526] font-semibold transition-colors py-2 border-b border-border-stone/60"
            >
              {t.teas}
            </a>
            <a
              href="#contactos"
              onClick={() => setMobileMenuOpen(false)}
              className="font-heading text-2xl text-[#2D5A43] hover:text-[#183526] font-semibold transition-colors py-2 border-b border-border-stone/60"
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
              className="w-full flex items-center justify-center space-x-2 bg-[#20362B] text-ivory py-4 rounded-xl text-xs uppercase tracking-[0.18em] font-medium active:scale-[0.98] transition-all"
            >
              <span>{t.book} (WhatsApp)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="text-center text-xs text-[#3D7056] tracking-wider">
              <p>{COMPANY.location.shortAddress}</p>
              <p className="mt-1 font-mono font-medium">{COMPANY.contact.displayPhone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
