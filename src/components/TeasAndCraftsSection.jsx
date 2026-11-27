import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TEAS_COLLECTION, LUXURY_HOUSE, GIFT_VOUCHER, COMPANY } from '../data/content';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { Gift, Coffee, Sparkles, ArrowUpRight } from 'lucide-react';

export default function TeasAndCraftsSection() {
  const { lang } = useLanguage();

  const teasCtaUrl = getWhatsAppUrl(
    lang,
    lang === 'pt'
      ? 'Olá Eva! Gostaria de saber mais informações e encomendar Chás AMA-TE.'
      : 'Hello Eva! I would like to learn more and order AMA-TE Teas.'
  );

  const luxuryCtaUrl = getWhatsAppUrl(
    lang,
    lang === 'pt'
      ? 'Olá Eva! Gostaria de conhecer as peças artesanais em resina AMA-TE Luxury House.'
      : 'Hello Eva! I would like to see the AMA-TE Luxury House handcrafted resin pieces.'
  );

  const voucherCtaUrl = getWhatsAppUrl(
    lang,
    lang === 'pt'
      ? 'Olá Eva! Gostaria de adquirir um Voucher Presente AMA-TE.'
      : 'Hello Eva! I would like to purchase an AMA-TE Gift Voucher.'
  );

  return (
    <section id="chas" className="py-20 sm:py-28 lg:py-32 bg-cream border-t border-border-stone/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header with Direct Title (NO tags, NO badges) */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight">
            {lang === 'pt' ? 'Chás AMA-TE & Luxury House' : 'AMA-TE Teas & Luxury House'}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-muted leading-relaxed font-light">
            {lang === 'pt'
              ? 'Coleções de ervas medicinais, arte artesanal com energia e vouchers de cuidado para oferecer a quem amas.'
              : 'Artisanal medicinal tea blends, resin energetic art, and gift vouchers for those you cherish.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Chás AMA-TE */}
          <div className="lg:col-span-7 bg-ivory rounded-2xl p-7 sm:p-9 border border-border-stone shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-green-deep">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-charcoal font-medium">
                    {TEAS_COLLECTION.title[lang]}
                  </h3>
                  <span className="text-xs text-charcoal-muted font-light">
                    {TEAS_COLLECTION.subtitle[lang]}
                  </span>
                </div>
              </div>

              {/* 7 Chakras Teas */}
              <div className="mt-6">
                <span className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-3">
                  {lang === 'pt' ? 'Coleção 7 Chakras:' : '7 Chakras Collection:'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal-muted font-light">
                  {TEAS_COLLECTION.chakras.map((chk, i) => (
                    <div key={i} className="p-2 bg-cream/70 rounded-lg border border-border-stone/60">
                      <span className="font-medium text-charcoal block">{chk.name[lang]}</span>
                      <span className="text-[11px] text-charcoal-subtle">{chk.focus[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Therapeutic Blends */}
              <div className="mt-6 pt-5 border-t border-border-stone">
                <span className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-2.5">
                  {lang === 'pt' ? 'Blends Terapêuticos & Bem-Estar:' : 'Therapeutic & Well-Being Blends:'}
                </span>
                <div className="flex flex-wrap gap-2 text-xs text-charcoal-muted">
                  {TEAS_COLLECTION.therapeuticBlends.map((blend, i) => (
                    <span key={i} className="px-2.5 py-1 bg-cream rounded-md border border-border-stone/80">
                      {blend[lang]}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-5 text-xs text-charcoal-subtle flex items-center gap-3">
                <span className="uppercase tracking-wider font-medium text-charcoal">
                  {lang === 'pt' ? 'Formatos:' : 'Sizes:'}
                </span>
                {TEAS_COLLECTION.sizes.map((s, i) => (
                  <span key={i} className="font-mono bg-cream px-2 py-0.5 rounded border border-border-stone/60">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-border-stone">
              <a
                href={teasCtaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-green-deep hover:text-green-accent transition-colors"
              >
                <span>{lang === 'pt' ? 'Encomendar Chás no WhatsApp' : 'Order Teas on WhatsApp'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Luxury House & Voucher Presente */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            
            {/* Peças AMA-TE Luxury House */}
            <div className="bg-ivory rounded-2xl p-7 sm:p-8 border border-border-stone shadow-sm flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-green-deep">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-charcoal font-medium">
                      {LUXURY_HOUSE.title[lang]}
                    </h3>
                    <span className="text-xs text-charcoal-muted font-light">
                      {LUXURY_HOUSE.subtitle[lang]}
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {LUXURY_HOUSE.categories.map((cat, i) => (
                    <div key={i} className="p-2.5 bg-cream/70 rounded-lg border border-border-stone/60 text-xs text-charcoal font-medium">
                      {cat[lang]}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border-stone">
                <a
                  href={luxuryCtaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-green-deep hover:text-green-accent transition-colors"
                >
                  <span>{lang === 'pt' ? 'Conhecer Peças Luxury House' : 'Discover Luxury House Pieces'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
                </a>
              </div>
            </div>

            {/* Voucher Presente */}
            <div className="bg-green-deep text-ivory rounded-2xl p-7 sm:p-8 border border-border-dark flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <Gift className="w-5 h-5 text-ivory/80" />
                  <h3 className="font-serif text-xl sm:text-2xl text-ivory font-medium">
                    {GIFT_VOUCHER.title[lang]}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-ivory/80 leading-relaxed font-light">
                  {GIFT_VOUCHER.subtitle[lang]} {GIFT_VOUCHER.tagline[lang]}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border-dark/60">
                <a
                  href={voucherCtaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-ivory hover:text-ivory/80 transition-colors"
                >
                  <span>{lang === 'pt' ? 'Adquirir Voucher no WhatsApp' : 'Get Voucher on WhatsApp'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
