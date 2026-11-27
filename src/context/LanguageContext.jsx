import React, { createContext, useContext, useState, useEffect } from 'react';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '../utils/whatsapp';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('amate_lang');
      if (saved === 'pt' || saved === 'en') return saved;
    }
    return 'pt'; // Portuguese of Portugal is primary
  });

  const setLang = (newLang) => {
    if (newLang === 'pt' || newLang === 'en') {
      setLangState(newLang);
      if (typeof window !== 'undefined') {
        localStorage.setItem('amate_lang', newLang);
      }
    }
  };

  const toggleLang = () => {
    setLang(lang === 'pt' ? 'en' : 'pt');
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
      
      const metaDescription = document.querySelector('meta[name="description"]');
      if (lang === 'pt') {
        document.title = "AMA-TE by Eva Carreira | Bem-Estar, Terapias & Massagens no Cartaxo";
        if (metaDescription) {
          metaDescription.setAttribute('content', 'Espaço boutique de bem-estar, massagens e terapias no Cartaxo, Portugal. Tratamentos personalizados com Eva Carreira para equilíbrio físico e serenidade.');
        }
      } else {
        document.title = "AMA-TE by Eva Carreira | Boutique Wellness & Therapeutic Massages in Cartaxo";
        if (metaDescription) {
          metaDescription.setAttribute('content', 'Boutique wellness sanctuary and therapeutic massage retreat in Cartaxo, Portugal. Personalized treatments by Eva Carreira for body balance and deep tranquility.');
        }
      }
    }
  }, [lang]);

  const whatsappUrl = getWhatsAppUrl(lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, whatsappUrl, whatsappNumber: WHATSAPP_CONFIG.displayNumber }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
