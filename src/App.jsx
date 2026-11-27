import React from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import PillarsSection from './components/PillarsSection';
import ServicesSection from './components/ServicesSection';
import TeasAndCraftsSection from './components/TeasAndCraftsSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import SectionTransition from './components/SectionTransition';
import { MessageCircle } from 'lucide-react';

function FloatingWhatsAppButton() {
  const { whatsappUrl, lang } = useLanguage();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center space-x-2.5 px-4 py-3 bg-[#0E1A13] text-ivory rounded-full shadow-[0_8px_30px_rgba(10,18,12,0.35)] hover:bg-[#182C20] active:scale-95 transition-all text-xs tracking-wider uppercase font-medium border border-[#2D5A43]/40"
      aria-label={lang === 'pt' ? 'Contactar por WhatsApp' : 'Contact via WhatsApp'}
    >
      <MessageCircle className="w-4 h-4 fill-ivory/20" />
      <span className="hidden sm:inline font-sans font-medium">WhatsApp</span>
    </a>
  );
}

function MainContent() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans flex flex-col overflow-x-hidden selection:bg-[#14241B] selection:text-ivory">
      <Navbar />
      <main className="flex-1">
        <Hero />
        
        <SectionTransition>
          <AboutSection />
        </SectionTransition>

        <SectionTransition>
          <PillarsSection />
        </SectionTransition>

        <SectionTransition>
          <ServicesSection />
        </SectionTransition>

        <SectionTransition>
          <TeasAndCraftsSection />
        </SectionTransition>

        <SectionTransition>
          <BookingSection />
        </SectionTransition>
      </main>
      
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}
