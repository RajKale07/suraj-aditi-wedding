import React from 'react';
import { m } from 'framer-motion';
import { Heart } from 'lucide-react';
import { WeddingCard } from '../../components/WeddingCard/WeddingCard';
import {
  CoupleTraditionalMotif,
  SectionDivider,
  ToranGarland,
  TempleArchHeader,
} from '../../assets/decorations/MaharashtrianOrnaments';
import { MangalKalashIcon } from '../../assets/decorations/RoyalTemplateArt';
import { useLanguage } from '../../context/LanguageContext';
import { WEDDING_DATA } from '../../data/weddingData';

export const CoupleSection: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const { couple, muhurat } = WEDDING_DATA;

  return (
    <section id="wedding" className="py-5 sm:py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <WeddingCard showPaithaniBorder>
          {/* Decorative Top Real Floral Toran & Peshwai Temple Arch */}
          <div className="-mx-4 -mt-6 sm:-mx-9 sm:-mt-9 mb-2">
            <ToranGarland className="w-full" />
          </div>
          <div className="flex justify-center mb-1.5">
            <TempleArchHeader className="w-full max-w-sm h-9 sm:h-11" />
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-2">
              <MangalKalashIcon className="w-20 h-20 sm:w-24 sm:h-24" />
            </div>

            {/* Heading: ॥ शुभविवाह ॥ */}
            <m.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#6B0F1A]"
            >
              {pick(couple.shubhvivahTitle)}
            </m.h2>

            <div className="flex justify-center my-2.5">
              <SectionDivider className="w-52 h-6" />
            </div>

            {/* Traditional Interlocking Rings & Mundavalya Illustration */}
            <div className="flex justify-center my-1.5">
              <CoupleTraditionalMotif className="w-18 h-18 sm:w-22 sm:h-22" />
            </div>

            {/* Symmetrical Bride & Groom Cards with Real Portraits + Marathi Parent Details */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-5 sm:gap-6 my-5 sm:my-7">
              {/* GROOM CARD */}
              <m.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#FDF8EE] via-[#FAF1DE] to-[#F3E4C4] border-2 border-[#D4AF37]/75 shadow-md"
              >
                <div className="w-full max-w-[280px] aspect-[4/3] mb-4 rounded-t-[84px] rounded-b-2xl border-2 border-[#D4AF37] p-1.5 bg-gradient-to-b from-[#F6E39C]/65 via-[#FFFDF8] to-[#D4AF37]/30 shadow-lg overflow-hidden">
                  <div className="w-full h-full rounded-t-[76px] rounded-b-xl overflow-hidden bg-[#EFE0C5]">
                    <img
                      src={couple.groomPhotoUrl}
                      alt={pick(couple.groom)}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-[50%_18%] transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                <div className="text-center w-full">
                  <span className="inline-block rounded-full bg-[#4A0404] border border-[#D4AF37] px-3.5 py-0.5 text-xs font-semibold text-[#F6E39C] mb-2 shadow-xs">
                    {t.couple.groomLabel}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#4A0404]">
                    {pick(couple.groom)}
                  </h3>

                  {/* Parent & Grandparent Details shown right under Groom name in Marathi only */}
                  {lang === 'mr' && (
                    <div className="mt-3 pt-3 border-t border-[#D4AF37]/45 space-y-1 text-xs sm:text-sm text-[#5C372E] leading-relaxed">
                      {couple.groomLineageMr.map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              </m.div>

              {/* Center Sacred Bond Divider */}
              <div className="flex md:flex-col items-center justify-center gap-2 py-0.5">
                <div className="h-[1px] w-14 md:w-[1px] md:h-14 bg-[#D4AF37]/60" aria-hidden="true" />
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-b from-[#6B0F1A] to-[#4A0404] text-[#F6E39C] border-2 border-[#D4AF37] shadow-lg shrink-0">
                  <Heart className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" aria-hidden="true" />
                </span>
                <div className="h-[1px] w-14 md:w-[1px] md:h-14 bg-[#D4AF37]/60" aria-hidden="true" />
              </div>

              {/* BRIDE CARD */}
              <m.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#FDF8EE] via-[#FAF1DE] to-[#F3E4C4] border-2 border-[#D4AF37]/75 shadow-md"
              >
                <div className="w-full max-w-[280px] aspect-[4/3] mb-4 rounded-t-[84px] rounded-b-2xl border-2 border-[#D4AF37] p-1.5 bg-gradient-to-b from-[#F6E39C]/65 via-[#FFFDF8] to-[#D4AF37]/30 shadow-lg overflow-hidden">
                  <div className="w-full h-full rounded-t-[76px] rounded-b-xl overflow-hidden bg-[#EFE0C5]">
                    <img
                      src={couple.bridePhotoUrl}
                      alt={pick(couple.bride)}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-[50%_18%] transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                <div className="text-center w-full">
                  <span className="inline-block rounded-full bg-[#4A0404] border border-[#D4AF37] px-3.5 py-0.5 text-xs font-semibold text-[#F6E39C] mb-2 shadow-xs">
                    {t.couple.brideLabel}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#4A0404]">
                    {pick(couple.bride)}
                  </h3>

                  {/* Parent & Grandparent Details shown right under Bride name in Marathi only */}
                  {lang === 'mr' && (
                    <div className="mt-3 pt-3 border-t border-[#D4AF37]/45 space-y-1 text-xs sm:text-sm text-[#5C372E] leading-relaxed">
                      {couple.brideLineageMr.map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              </m.div>
            </div>

            {/* Wedding Date & Muhurat Highlight Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5E0A14] via-[#4A0404] to-[#5E0A14] text-[#F6E39C] border-2 border-[#D4AF37] px-5 py-2 text-xs sm:text-base font-medium shadow-md mb-4">
              <span>{pick(muhurat.dateDisplay)}</span>
              <span aria-hidden="true">•</span>
              <span>{pick(muhurat.timeDisplay)}</span>
            </div>

            <p className="max-w-2xl mx-auto text-xs sm:text-base text-[#5C372E] leading-relaxed">
              {t.couple.invitationText}
            </p>
          </div>
        </WeddingCard>
      </div>
    </section>
  );
};
