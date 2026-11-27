import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, COMPANY } from '../data/content';
import { WHATSAPP_CONFIG } from '../utils/whatsapp';
import { MessageCircle, MapPin, Phone, Clock, ArrowUpRight, Send, Instagram } from 'lucide-react';

export default function BookingSection() {
  const { lang, whatsappUrl } = useLanguage();
  const t = CONTENT[lang].booking;
  const locT = CONTENT[lang].location;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    timing: '',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    let message = '';
    if (lang === 'pt') {
      message = `Olá Eva Carreira! Gostaria de agendar uma sessão no AMA-TE:\n\n` +
        `• Nome: ${formData.name || 'Não indicado'}\n` +
        `• Contacto: ${formData.phone || 'Não indicado'}\n` +
        `• Terapia/Serviço: ${formData.service || 'A definir'}\n` +
        `• Horário Preferencial: ${formData.timing || 'Flexível'}\n` +
        (formData.notes ? `• Observações: ${formData.notes}\n` : '') +
        `\nAgradeço a confirmação de disponibilidade!`;
    } else {
      message = `Hello Eva Carreira! I would like to book an appointment at AMA-TE:\n\n` +
        `• Name: ${formData.name || 'Not provided'}\n` +
        `• Contact: ${formData.phone || 'Not provided'}\n` +
        `• Therapy/Service: ${formData.service || 'To discuss'}\n` +
        `• Preferred Timing: ${formData.timing || 'Flexible'}\n` +
        (formData.notes ? `• Notes: ${formData.notes}\n` : '') +
        `\nThank you for checking your availability!`;
    }

    const targetUrl = `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(message)}`;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contactos" className="py-20 sm:py-28 lg:py-32 bg-ivory border-t border-border-stone/60">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Direct WhatsApp & Location Information */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Quick WhatsApp Action Card */}
            <div className="bg-cream rounded-2xl p-7 sm:p-8 border border-border-stone">
              <h3 className="font-serif text-2xl text-charcoal font-medium">
                {lang === 'pt' ? 'Atendimento WhatsApp' : 'WhatsApp Contact'}
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-charcoal-muted font-light leading-relaxed">
                {lang === 'pt'
                  ? 'Fala diretamente com Eva Carreira para marcações, dúvidas sobre tratamentos ou encomendas.'
                  : 'Speak directly with Eva Carreira for bookings, therapy questions or orders.'}
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center space-x-2 py-4 px-6 bg-green-deep text-ivory rounded-xl text-xs uppercase tracking-[0.2em] font-medium hover:bg-green-accent active:scale-[0.98] transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.directWhatsApp}</span>
              </a>

              <p className="mt-3 text-[11px] text-center text-charcoal-subtle font-mono">
                {COMPANY.contact.displayPhone}
              </p>
            </div>

            {/* Location & Details Card */}
            <div className="bg-cream rounded-2xl p-7 sm:p-8 border border-border-stone space-y-5 text-sm text-charcoal-muted">
              
              {/* Address */}
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-green-deep shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-charcoal text-xs uppercase tracking-wider">
                    {locT.addressLabel}
                  </span>
                  <span className="block mt-0.5 font-light">
                    {COMPANY.location.fullAddress}
                  </span>
                  <a
                    href={COMPANY.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs text-green-deep font-medium hover:underline mt-1"
                  >
                    <span>{locT.openInMaps}</span>
                    <ArrowUpRight className="w-3 h-3 ml-0.5" />
                  </a>
                </div>
              </div>

              {/* Hours / Policy */}
              <div className="flex items-start space-x-3.5 pt-4 border-t border-border-stone">
                <Clock className="w-5 h-5 text-green-deep shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-charcoal text-xs uppercase tracking-wider">
                    {locT.hoursLabel}
                  </span>
                  <span className="block mt-0.5 font-light">
                    {COMPANY.hours[lang]}
                  </span>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start space-x-3.5 pt-4 border-t border-border-stone">
                <Instagram className="w-5 h-5 text-green-deep shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-charcoal text-xs uppercase tracking-wider">
                    {locT.instagramLabel}
                  </span>
                  <a
                    href={COMPANY.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-0.5 text-xs text-green-deep hover:underline"
                  >
                    {COMPANY.contact.instagramHandle}
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Booking Request Form */}
          <div className="lg:col-span-7 bg-cream rounded-2xl p-7 sm:p-10 border border-border-stone shadow-sm">
            <h3 className="font-serif text-2xl sm:text-3xl text-charcoal font-medium mb-2">
              {lang === 'pt' ? 'Pedido de Atendimento' : 'Booking Request'}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-muted mb-8 font-light">
              {lang === 'pt'
                ? 'Indica os detalhes da sessão desejada. O teu pedido será enviado com amor diretamente para o WhatsApp de Eva Carreira.'
                : 'Share your session details. Your request will be sent directly to Eva Carreira on WhatsApp.'}
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-charcoal mb-2">
                    {t.form.name} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.form.namePlaceholder}
                    className="w-full bg-ivory border border-border-stone rounded-xl px-4 py-3 text-sm text-charcoal placeholder-charcoal-subtle/70 focus:outline-none focus:border-green-deep focus:ring-1 focus:ring-green-deep"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-charcoal mb-2">
                    {t.form.phone} *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.form.phonePlaceholder}
                    className="w-full bg-ivory border border-border-stone rounded-xl px-4 py-3 text-sm text-charcoal placeholder-charcoal-subtle/70 focus:outline-none focus:border-green-deep focus:ring-1 focus:ring-green-deep"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-charcoal mb-2">
                    {t.form.service}
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-ivory border border-border-stone rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-green-deep focus:ring-1 focus:ring-green-deep"
                  >
                    <option value="">{t.form.servicePlaceholder}</option>
                    <option value="Massagem Terapêutica / Relaxamento">
                      {lang === 'pt' ? 'Massagem Terapêutica / Relaxamento' : 'Therapeutic / Relaxation Massage'}
                    </option>
                    <option value="Tratamento de Dor e Contraturas">
                      {lang === 'pt' ? 'Tratamento de Dor e Contraturas' : 'Pain & Contractures Treatment'}
                    </option>
                    <option value="Alinhamento Energético e dos Chakras">
                      {lang === 'pt' ? 'Alinhamento Energético e dos Chakras' : 'Chakra & Energetic Alignment'}
                    </option>
                    <option value="Terapias Holísticas e Quânticas">
                      {lang === 'pt' ? 'Terapias Holísticas e Quânticas' : 'Holistic & Quantum Therapies'}
                    </option>
                    <option value="Consulta de Cartas / Tarot">
                      {lang === 'pt' ? 'Consulta de Cartas / Tarot' : 'Tarot / Cards Reading'}
                    </option>
                    <option value="Acompanhamento Individual ou Casal">
                      {lang === 'pt' ? 'Acompanhamento Individual ou Casal' : 'Individual or Couples Guidance'}
                    </option>
                    <option value="Chás AMA-TE / Peças Luxury House">
                      {lang === 'pt' ? 'Chás AMA-TE / Peças Luxury House' : 'AMA-TE Teas / Luxury House'}
                    </option>
                    <option value="Voucher Presente">
                      {lang === 'pt' ? 'Voucher Presente' : 'Gift Voucher'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-charcoal mb-2">
                    {t.form.timing}
                  </label>
                  <input
                    type="text"
                    name="timing"
                    value={formData.timing}
                    onChange={handleChange}
                    placeholder={t.form.timingPlaceholder}
                    className="w-full bg-ivory border border-border-stone rounded-xl px-4 py-3 text-sm text-charcoal placeholder-charcoal-subtle/70 focus:outline-none focus:border-green-deep focus:ring-1 focus:ring-green-deep"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-charcoal mb-2">
                  {t.form.notes}
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder={t.form.notesPlaceholder}
                  className="w-full bg-ivory border border-border-stone rounded-xl px-4 py-3 text-sm text-charcoal placeholder-charcoal-subtle/70 focus:outline-none focus:border-green-deep focus:ring-1 focus:ring-green-deep resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center space-x-2 py-4 px-6 bg-green-deep hover:bg-green-accent text-ivory rounded-xl text-xs uppercase tracking-[0.2em] font-medium active:scale-[0.98] transition-all shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>{t.form.submit}</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
