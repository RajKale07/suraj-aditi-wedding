import React from 'react';
import { m } from 'framer-motion';
import { WeddingCard } from '../../components/WeddingCard/WeddingCard';
import {
  SectionDivider,
  TempleArchHeader,
  ToranGarland,
} from '../../assets/decorations/MaharashtrianOrnaments';
import {
  MangalKalashIcon,
  MaharashtrianSamaiLamp,
} from '../../assets/decorations/RoyalTemplateArt';
import { useLanguage } from '../../context/LanguageContext';
import { WEDDING_DATA } from '../../data/weddingData';

export const ClosingSection: React.FC = () => {
  const { t, pick } = useLanguage();
  const { closing } = WEDDING_DATA;

  return (
    <section className="py-5 sm:py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <WeddingCard showPaithaniBorder className="text-center">
          {/* Real Mango-Leaf, Marigold & Mogra Top Toran */}
          <div className="-mx-4 -mt-6 sm:-mx-9 sm:-mt-9 mb-2">
            <ToranGarland className="w-full" />
          </div>

          <div className="flex justify-center mb-2">
            <TempleArchHeader className="w-full max-w-xs h-9 sm:h-10" />
          </div>

          <div className="flex justify-center mb-2">
            <MangalKalashIcon className="w-20 h-20 sm:w-24 sm:h-24" />
          </div>

          <m.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#6B0F1A]"
          >
            {pick(closing.title)}
          </m.h2>

          <p className="mt-3 max-w-xl mx-auto text-xs sm:text-base text-[#5C372E] leading-relaxed">
            {pick(closing.message)}
          </p>

          <div className="flex justify-center my-5">
            <SectionDivider className="w-48 h-5" />
          </div>

          {/* Flanking Traditional Maharashtrian Samai Oil Lamps + Sacred Sign-off */}
          <div className="flex items-center justify-center gap-3 sm:gap-8 my-2">
            <MaharashtrianSamaiLamp className="w-9 h-18 sm:w-12 sm:h-24 shrink-0" />

            <div className="text-center">
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#4A0404]">
                {pick(closing.signature)}
              </p>

              <p className="mt-2 font-display text-lg sm:text-2xl font-bold text-[#851824]">
                {pick(closing.mantra)}
              </p>

              <p className="mt-2.5 text-xs sm:text-sm font-medium text-[#78550C]">
                {t.footer.awaitingPresence}
              </p>
              <p className="mt-1 font-display text-sm sm:text-base font-semibold text-[#6B0F1A]">
                {t.footer.withRegards}
              </p>
            </div>

            <MaharashtrianSamaiLamp className="w-9 h-18 sm:w-12 sm:h-24 shrink-0" />
          </div>
        </WeddingCard>
      </div>
    </section>
  );
};
