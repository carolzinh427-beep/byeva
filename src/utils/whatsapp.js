export const WHATSAPP_CONFIG = {
  number: "351916659212",
  displayNumber: "+351 916 659 212",
  defaultMessages: {
    pt: "Olá! Gostaria de conhecer os tratamentos do AMA-TE by Eva Carreira e saber mais sobre os agendamentos.",
    en: "Hello! I would like to learn more about the treatments at AMA-TE by Eva Carreira and enquire about appointments."
  }
};

/**
 * Builds the direct WhatsApp link according to the mandatory guidelines.
 * @param {'pt' | 'en'} lang Current active language
 * @param {string} [customMessage] Optional custom message
 * @returns {string} The full WhatsApp URL
 */
export function getWhatsAppUrl(lang = 'pt', customMessage = null) {
  const message = customMessage || WHATSAPP_CONFIG.defaultMessages[lang] || WHATSAPP_CONFIG.defaultMessages.pt;
  return `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a treatment-specific booking message in PT or EN.
 */
export function getTreatmentBookingUrl(treatmentName, lang = 'pt') {
  if (lang === 'pt') {
    const text = `Olá! Gostaria de obter mais informações e marcar o tratamento "${treatmentName}" no AMA-TE by Eva Carreira.`;
    return `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(text)}`;
  } else {
    const text = `Hello! I would like to enquire and book the "${treatmentName}" treatment at AMA-TE by Eva Carreira.`;
    return `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(text)}`;
  }
}
