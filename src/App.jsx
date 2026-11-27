import React from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PhilosophySection from './components/PhilosophySection';
import TreatmentsSection from './components/TreatmentsSection';
import ExperienceSection from './components/ExperienceSection';
import TestimonialsSection from './components/TestimonialsSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';

function FloatingWhatsAppButton() {
  const { whatsappUrl, lang } = useLanguage();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center space-x-2.5 px-4 py-3 bg-green-deep text-ivory rounded-full shadow-[0_6px_25px_rgba(26,41,34,0.18)] hover:bg-green-accent active:scale-95 transition-all text-xs tracking-wider uppercase font-medium border border-border-stone/20"
      aria-label={lang === 'pt' ? 'Contactar por WhatsApp' : 'Contact via WhatsApp'}
    >
      <MessageCircle className="w-4 h-4 fill-ivory/20" />
      <span className="hidden sm:inline font-sans font-medium">WhatsApp</span>
    </a>
  );
}

function MainContent() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans flex flex-col overflow-x-hidden selection:bg-green-deep selection:text-ivory">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PhilosophySection />
        <TreatmentsSection />
        <ExperienceSection />
        <TestimonialsSection />
        <BookingSection />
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
