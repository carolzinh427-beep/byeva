import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY, CONTENT } from '../data/content';
import { Instagram } from 'lucide-react';

/**
 * RODAPÉ MINIMALISTA (DIRECTIVE 9)
 * Incluir estritamente:
 * 1. Logótipo AMA-TE by Eva Carreira
 * 2. Localização: Cartaxo, Portugal
 * 3. Telefone com ligação para WhatsApp (916 659 212)
 * 4. Instagram (@ama.te_by.evacarreira)
 * 5. Direitos reservados
 */
export default function Footer() {
  const { lang, whatsappUrl } = useLanguage();
  const currentYear = new Date().getFullYear();
  const t = CONTENT[lang].footer;

  return (
    <footer className="bg-green-dark text-ivory py-12 border-t border-border-dark">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          
          {/* 1. Logótipo AMA-TE by Eva Carreira */}
          <div className="flex items-center space-x-3">
            <img
              src="/images/logo-coracao-transparente.png"
              alt="AMA-TE by Eva Carreira"
              className="h-8 w-auto object-contain brightness-0 invert opacity-90"
            />
            <div className="flex flex-col items-start text-left">
              <span className="font-serif text-xl font-normal tracking-[0.16em] text-ivory">
                AMA-TE
              </span>
              <span className="text-[9px] font-sans uppercase tracking-[0.22em] text-ivory/60 -mt-0.5">
                by Eva Carreira
              </span>
            </div>
          </div>

          {/* 2. Localização & 3. Telefone com WhatsApp & 4. Instagram */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-ivory/80 font-light tracking-wide">
            {/* Localização: Cartaxo, Portugal */}
            <span>{COMPANY.location.shortAddress}</span>

            <span className="hidden sm:inline text-ivory/30">•</span>

            {/* Telefone com ligação para WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ivory transition-colors font-mono underline decoration-ivory/30 underline-offset-4"
              aria-label="Contactar por WhatsApp"
            >
              {COMPANY.contact.displayPhone}
            </a>

            <span className="hidden sm:inline text-ivory/30">•</span>

            {/* Instagram */}
            <a
              href={COMPANY.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 hover:text-ivory transition-colors"
              aria-label="Seguir no Instagram"
            >
              <Instagram className="w-3.5 h-3.5 opacity-80" />
              <span>{COMPANY.contact.instagramHandle}</span>
            </a>
          </div>

          {/* 5. Direitos reservados */}
          <div className="text-[11px] text-ivory/50 tracking-wider">
            © {currentYear} AMA-TE. {t.rights}
          </div>

        </div>

      </div>
    </footer>
  );
}
