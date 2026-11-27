export const COMPANY = {
  name: "AMA-TE by Eva Carreira",
  tagline: {
    pt: "Espaço boutique de bem-estar, massagens e terapias",
    en: "Boutique wellness sanctuary, massage and therapies"
  },
  location: {
    city: "Cartaxo, Portugal",
    fullAddress: "Rua Velha, 37, Ribeira do Cartaxo, 2070 Cartaxo, Portugal",
    shortAddress: "Cartaxo, Portugal",
    googleMapsUrl: "https://maps.google.com/?q=Rua+Velha+37+Cartaxo+Portugal"
  },
  contact: {
    phone: "+351 916 659 212",
    rawPhone: "351916659212",
    whatsappUrl: "https://wa.me/351916659212",
    instagramUrl: "https://instagram.com/amate.evacarreira",
    instagramHandle: "@amate.evacarreira"
  },
  hours: {
    pt: "Segunda a Sábado, mediante marcação prévia",
    en: "Monday to Saturday, by prior appointment"
  }
};

export const TREATMENTS = [
  {
    id: "relaxamento-profundo",
    image: "/images/hero-massage.jpg",
    name: {
      pt: "Massagem de Relaxamento Profundo",
      en: "Deep Relaxation Massage"
    },
    duration: "60 / 90 min",
    description: {
      pt: "Movimentos envolventes, ritmo calmo e óleos vegetais aquecidos que atuam sobre o sistema nervoso, aliviando tensões acumuladas e restabelecendo a calma interior.",
      en: "Enveloping flowing strokes, gentle rhythm, and warmed botanical oils that soothe the nervous system, releasing accumulated stress and restoring deep inner peace."
    },
    highlights: {
      pt: ["Alívio de tensões", "Melhoria do sono", "Equilíbrio sensorial"],
      en: ["Stress release", "Sleep improvement", "Sensory balance"]
    }
  },
  {
    id: "terapeutica-dor",
    image: "/images/detail-placeholder.jpg",
    name: {
      pt: "Massagem Terapêutica e Alívio da Dor",
      en: "Therapeutic & Pain Relief Massage"
    },
    duration: "50 / 75 min",
    description: {
      pt: "Técnicas direcionadas e pressão personalizada sobre pontos de tensão muscular, contraturas e dores posturais, promovendo mobilidade e alívio prolongado.",
      en: "Targeted techniques and customized pressure focusing on muscular tension, contractures, and postural strain to promote mobility and lasting physical relief."
    },
    highlights: {
      pt: ["Descompressão muscular", "Alívio de contraturas", "Mobilidade"],
      en: ["Muscle decompression", "Contracture relief", "Enhanced mobility"]
    }
  },
  {
    id: "ritual-holistico",
    image: "/images/hero-candlelit-sanctuary.jpg",
    name: {
      pt: "Ritual Holístico e Aromaterapia Sensorial",
      en: "Holistic Ritual & Sensory Aromatherapy"
    },
    duration: "75 / 90 min",
    description: {
      pt: "Uma viagem sensorial completa onde o toque terapêutico se une à sinergia de óleos essenciais puros, proporcionando regeneração física e energética.",
      en: "A complete sensory journey combining therapeutic touch with the synergy of pure essential oils, bringing physical renewal and energetic harmony."
    },
    highlights: {
      pt: ["Óleos essenciais puros", "Harmonização energética", "Relaxamento integral"],
      en: ["Pure essential oils", "Energy harmonization", "Complete renewal"]
    }
  },
  {
    id: "reabilitacao-desportiva",
    image: "/images/venue-suite.jpg",
    name: {
      pt: "Reabilitação e Recuperação Muscular",
      en: "Rehabilitation & Muscle Recovery"
    },
    duration: "60 min",
    description: {
      pt: "Indicada para recuperação após esforço físico intenso ou recuperação muscular, estimulando a circulação sanguínea e a regeneração tecidual.",
      en: "Tailored for recovery after intense physical exertion or muscle fatigue, stimulating blood circulation and accelerating natural tissue regeneration."
    },
    highlights: {
      pt: ["Recuperação muscular", "Drenagem e circulação", "Restauração de energia"],
      en: ["Muscle recovery", "Circulation support", "Energy restoration"]
    }
  }
];

export const PILLARS = [
  {
    id: "presenca",
    title: {
      pt: "Presença e Dedicação Exclusiva",
      en: "Undivided Presence & Dedication"
    },
    description: {
      pt: "Cada atendimento é reservado com tempo generoso entre sessões, assegurando um ambiente sereno, sem pressas nem interrupções.",
      en: "Each appointment is scheduled with generous spacing, ensuring a serene, unhurried atmosphere dedicated entirely to your well-being."
    }
  },
  {
    id: "personalizacao",
    title: {
      pt: "Cuidado Individualizado",
      en: "Personalized Care"
    },
    description: {
      pt: "Antes de cada sessão, compreendemos as suas necessidades específicas para adaptar a intensidade, as técnicas e os óleos a utilizar.",
      en: "Before each session, we listen to your specific needs to tailor the intensity, techniques, and botanical oils to your body's condition."
    }
  },
  {
    id: "intimidade",
    title: {
      pt: "Refúgio de Serenidade no Cartaxo",
      en: "Sanctuary of Serenity in Cartaxo"
    },
    description: {
      pt: "Um espaço boutique concebido com materiais nobres, aromas naturais e iluminação suave, pensado para acolher com conforto e discrição.",
      en: "A boutique space designed with natural materials, pure aromas, and soft lighting, created to welcome you with comfort and utmost discretion."
    }
  }
];

export const TESTIMONIALS = [
  {
    id: "1",
    author: "Margarida Silva",
    location: "Cartaxo",
    comment: {
      pt: "A Eva tem mãos verdadeiramente mágicas. O espaço transmite uma paz imediata e a atenção ao detalhe é exemplar. Saí com o corpo leve e sem a tensão nos ombros que sentia há meses.",
      en: "Eva has truly magical hands. The space brings immediate tranquility and the attention to detail is exemplary. I left feeling light and relieved of months of shoulder tension."
    }
  },
  {
    id: "2",
    author: "António Ferreira",
    location: "Santarém",
    comment: {
      pt: "Excelente profissional. A massagem terapêutica ajudou-me imenso com uma dor lombar persistente. Recomendo vivamente a quem procura um cuidado autêntico e de confiança.",
      en: "Outstanding professional. The therapeutic massage made a significant difference with persistent lower back pain. Highly recommended for anyone seeking genuine, trusted care."
    }
  },
  {
    id: "3",
    author: "Clara Mendonça",
    location: "Azambuja",
    comment: {
      pt: "O ritual com óleos essenciais foi uma das melhores experiências que já vivenciei. A serenidade e o profissionalismo da Eva fazem do AMA-TE um local indispensável.",
      en: "The essential oil ritual was one of the finest experiences I have ever had. Eva's serene demeanor and professionalism make AMA-TE an essential retreat."
    }
  }
];

export const CONTENT = {
  pt: {
    nav: {
      treatments: "Tratamentos",
      philosophy: "Eva Carreira",
      experience: "A Experiência",
      testimonials: "Avaliações",
      contact: "Contactos",
      book: "Marcar",
      bookShort: "Marcar"
    },
    hero: {
      title: "O Cuidado que o Seu Corpo Merece",
      subtitle: "Espaço boutique no Cartaxo dedicado ao alívio de tensões, equilíbrio físico e serenidade profunda através do toque terapêutico de Eva Carreira.",
      ctaPrimary: "Marcar Experiência",
      ctaSecondary: "Conhecer Tratamentos"
    },
    philosophy: {
      title: "Eva Carreira e a Arte do Toque Consciente",
      paragraph1: "No AMA-TE, cada sessão é mais do que uma massagem: é um momento de escuta atenta das necessidades do seu corpo. Com vasta experiência em terapias manuais, reabilitação e alívio da dor, Eva Carreira combina técnica apurada e sensibilidade para restabelecer o bem-estar duradouro.",
      paragraph2: "Acreditamos que o relaxamento verdadeiro surge quando o corpo é tratado com respeito, tempo e conhecimento. Num refúgio pensado ao detalhe no Cartaxo, encontra a pausa necessária para cuidar de si.",
      badge1: "Atendimento Personalizado",
      badge2: "Terapias Manuais e Bem-Estar",
      badge3: "Espaço Privado no Cartaxo"
    },
    treatments: {
      title: "Tratamentos de Assinatura",
      subtitle: "Cuidados terapêuticos desenhados para responder às exigências físicas e emocionais do seu dia a dia.",
      viewMore: "Saiba mais",
      bookTreatment: "Marcar Tratamento"
    },
    experience: {
      title: "A Experiência no AMA-TE",
      subtitle: "Cada pormenor foi concebido para que desligue do ritmo diário e reencontre o seu equilíbrio natural."
    },
    testimonials: {
      title: "Palavras de Quem Nos Visita",
      subtitle: "A confiança dos nossos clientes reflete o compromisso com um atendimento de excelência."
    },
    booking: {
      title: "Marcar a Sua Experiência",
      subtitle: "Entre em contacto direto connosco pelo WhatsApp para esclarecer dúvidas ou agendar a sua sessão no Cartaxo.",
      form: {
        name: "O seu nome",
        namePlaceholder: "Como prefere ser tratado(a)",
        phone: "Telemóvel",
        phonePlaceholder: "Ex: 912 345 678",
        treatment: "Tratamento pretendido",
        treatmentPlaceholder: "Selecione um tratamento",
        date: "Data e horário preferencial",
        datePlaceholder: "Ex: Sexta-feira de manhã",
        notes: "Observações ou questões específicas (opcional)",
        notesPlaceholder: "Indique se tem alguma dor específica, restrição ou preferência",
        submit: "Continuar no WhatsApp",
        directWhatsAppCta: "Conversar Diretamente no WhatsApp"
      },
      directCallout: "Preferência por contacto rápido? Fale connosco através do WhatsApp oficial.",
      whatsappBtnText: "Falar pelo WhatsApp"
    },
    location: {
      title: "Localização e Contactos",
      subtitle: "Estamos situados no Cartaxo, num local tranquilo e de fácil acesso.",
      addressLabel: "Morada",
      hoursLabel: "Horário de Atendimento",
      phoneLabel: "Telemóvel e WhatsApp",
      openInMaps: "Ver no Google Maps"
    },
    footer: {
      rights: "Todos os direitos reservados.",
      developedWith: "AMA-TE by Eva Carreira"
    }
  },
  en: {
    nav: {
      treatments: "Treatments",
      philosophy: "Eva Carreira",
      experience: "Experience",
      testimonials: "Reviews",
      contact: "Contact",
      book: "Book",
      bookShort: "Book"
    },
    hero: {
      title: "The Attentive Care Your Body Deserves",
      subtitle: "A boutique sanctuary in Cartaxo dedicated to stress relief, physical harmony, and profound serenity through Eva Carreira's therapeutic touch.",
      ctaPrimary: "Book an Experience",
      ctaSecondary: "Explore Treatments"
    },
    philosophy: {
      title: "Eva Carreira & The Art of Mindful Touch",
      paragraph1: "At AMA-TE, each session is more than a massage: it is a dedicated listening space for your body's specific needs. With deep expertise in manual therapies, pain management, and holistic recovery, Eva Carreira blends refined technique with genuine presence to restore lasting well-being.",
      paragraph2: "We believe true relaxation unfolds when the body is treated with time, reverence, and therapeutic mastery. In our tranquil retreat in Cartaxo, you will find the restorative pause your body and mind seek.",
      badge1: "Tailored Appointments",
      badge2: "Manual & Restorative Therapies",
      badge3: "Private Retreat in Cartaxo"
    },
    treatments: {
      title: "Signature Treatments",
      subtitle: "Therapeutic care crafted to meet the physical and emotional demands of your daily routine.",
      viewMore: "Learn more",
      bookTreatment: "Book Treatment"
    },
    experience: {
      title: "The AMA-TE Experience",
      subtitle: "Every detail has been curated to help you disconnect from daily rush and reconnect with natural balance."
    },
    testimonials: {
      title: "Words from Our Guests",
      subtitle: "The trust of our visitors is our greatest commitment to excellence and authentic care."
    },
    booking: {
      title: "Book Your Experience",
      subtitle: "Contact us directly via WhatsApp to enquire about treatments or reserve your private session in Cartaxo.",
      form: {
        name: "Your name",
        namePlaceholder: "How you would like to be addressed",
        phone: "Mobile number",
        phonePlaceholder: "E.g. +351 912 345 678",
        treatment: "Desired treatment",
        treatmentPlaceholder: "Choose a treatment",
        date: "Preferred date and time",
        datePlaceholder: "E.g. Friday morning",
        notes: "Preferences or special requests (optional)",
        notesPlaceholder: "Mention any specific tension, injury or requirement",
        submit: "Proceed to WhatsApp",
        directWhatsAppCta: "Message Directly on WhatsApp"
      },
      directCallout: "Prefer direct communication? Talk with us directly on our official WhatsApp.",
      whatsappBtnText: "Message on WhatsApp"
    },
    location: {
      title: "Location & Contact",
      subtitle: "Located in Cartaxo, Portugal, in a peaceful setting with convenient access.",
      addressLabel: "Address",
      hoursLabel: "Opening Hours",
      phoneLabel: "Phone & WhatsApp",
      openInMaps: "Open in Google Maps"
    },
    footer: {
      rights: "All rights reserved.",
      developedWith: "AMA-TE by Eva Carreira"
    }
  }
};
