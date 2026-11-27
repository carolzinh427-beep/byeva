import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, COMPANY, TREATMENTS } from '../data/content';
import { WHATSAPP_CONFIG } from '../utils/whatsapp';
import { MessageCircle, MapPin, Phone, Clock, ArrowUpRight, Send } from 'lucide-react';

export default function BookingSection() {
  const { lang, whatsappUrl } = useLanguage();
  const t = CONTENT[lang].booking;
  const locT = CONTENT[lang].location;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatment: '',
    date: '',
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
        `• Tratamento: ${formData.treatment || 'A esclarecer'}\n` +
        `• Preferência de Horário: ${formData.date || 'Flexível'}\n` +
        (formData.notes ? `• Observações: ${formData.notes}\n` : '') +
        `\nAgradeço a confirmação de disponibilidade!`;
    } else {
      message = `Hello Eva Carreira! I would like to book a session at AMA-TE:\n\n` +
        `• Name: ${formData.name || 'Not provided'}\n` +
        `• Contact: ${formData.phone || 'Not provided'}\n` +
        `• Treatment: ${formData.treatment || 'To discuss'}\n` +
        `• Preferred Timing: ${formData.date || 'Flexible'}\n` +
        (formData.notes ? `• Notes: ${formData.notes}\n` : '') +
        `\nThank you for checking your availability!`;
    }

    const targetUrl = `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(message)}`;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contactos" className="py-20 sm:py-28 lg:py-32 bg-ivory border-t border-border-stone/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Header with Direct Title (NO tags, NO badges) */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-muted leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Direct WhatsApp Action & Location Details */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Primary Direct WhatsApp Callout Card */}
            <div className="bg-cream rounded-2xl p-7 sm:p-8 border border-border-stone">
              <h3 className="font-serif text-2xl text-charcoal font-medium">
                {lang === 'pt' ? 'Atendimento WhatsApp' : 'Direct WhatsApp'}
              </h3>
              <p className="mt-3 text-sm text-charcoal-muted font-light leading-relaxed">
                {t.directCallout}
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center space-x-2 py-4 px-6 bg-green-deep text-ivory rounded-xl text-xs uppercase tracking-[0.2em] font-medium hover:bg-green-accent active:scale-[0.98] transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappBtnText}</span>
              </a>

              <p className="mt-3 text-[11px] text-center text-charcoal-subtle font-mono">
                {COMPANY.contact.phone}
              </p>
            </div>

            {/* Location & Opening Hours Card */}
            <div className="bg-cream rounded-2xl p-7 sm:p-8 border border-border-stone space-y-5 text-sm text-charcoal-muted">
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
                    className="inline-flex items-center text-xs text-green-deep font-medium hover:underline mt-1.5"
                  >
                    <span>{locT.openInMaps}</span>
                    <ArrowUpRight className="w-3 h-3 ml-0.5" />
                  </a>
                </div>
              </div>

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
            </div>

          </div>

          {/* Right Column: Intuitive Booking Request Form */}
          <div className="lg:col-span-7 bg-cream rounded-2xl p-7 sm:p-10 border border-border-stone shadow-sm">
            <h3 className="font-serif text-2xl sm:text-3xl text-charcoal font-medium mb-2">
              {lang === 'pt' ? 'Pedido de Marcação' : 'Appointment Request'}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-muted mb-8 font-light">
              {lang === 'pt'
                ? 'Preencha os detalhes da sua sessão. O pedido será enviado diretamente para o WhatsApp de Eva Carreira.'
                : 'Fill in your session details. Your request will be directly delivered to Eva Carreira on WhatsApp.'}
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
                    {t.form.treatment}
                  </label>
                  <select
                    name="treatment"
                    value={formData.treatment}
                    onChange={handleChange}
                    className="w-full bg-ivory border border-border-stone rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-green-deep focus:ring-1 focus:ring-green-deep"
                  >
                    <option value="">{t.form.treatmentPlaceholder}</option>
                    {TREATMENTS.map((tr) => (
                      <option key={tr.id} value={tr.name[lang]}>
                        {tr.name[lang]}
                      </option>
                    ))}
                    <option value="Outro / Informações gerais">
                      {lang === 'pt' ? 'Outro / Informações gerais' : 'Other / General inquiry'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-charcoal mb-2">
                    {t.form.date}
                  </label>
                  <input
                    type="text"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    placeholder={t.form.datePlaceholder}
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
