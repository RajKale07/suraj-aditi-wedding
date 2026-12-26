import React from 'react';
import { m } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { MandalaBg } from '../../assets/decorations/MandalaBg';
import {
  MandapCanopyTop,
  FloralCourtyardFooter,
  CurtainDrapePanel,
} from '../../assets/decorations/RoyalTemplateArt';
import { SectionDivider } from '../../assets/decorations/MaharashtrianOrnaments';
import { useLanguage } from '../../context/LanguageContext';
import { WEDDING_DATA } from '../../data/weddingData';
import { publicAsset } from '../../utils/assets';

interface WelcomeSectionProps {
  revealStage?: boolean;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({ revealStage = true }) => {
  const { t, pick } = useLanguage();
  const { deities, couple, muhurat } = WEDDING_DATA;
  const primaryDeity = deities[0];
  const familyDeities = deities.slice(1);

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Grand Real Royal Mandap Sanctuary */}
      <div className="relative mx-auto max-w-5xl min-h-[100svh] flex flex-col justify-between bg-gradient-to-b from-[#FAF3E4] via-[#FFFDF8] to-[#F7ECDA] border-x border-b border-[#D4AF37]/55 shadow-[var(--shadow-card)] overflow-hidden">
        {/* Top Real Photorealistic Velvet, Gold Zari & Fresh Marigold Mandap Canopy */}
        <div className="relative z-20 shrink-0">
          <MandapCanopyTop className="w-full" />
        </div>

        {/* Left & Right Framing Velvet Curtain Columns with Hanging Floral Strands */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-12 md:w-20 z-10 opacity-90">
          <CurtainDrapePanel side="left" className="w-full h-full" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-4 sm:w-12 md:w-20 z-10 opacity-90">
          <CurtainDrapePanel side="right" className="w-full h-full" />
        </div>

        {/* Subtle Rotating Mandala Behind Sacred Centerpiece */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
          <MandalaBg className="w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] animate-mandala-slow" />
        </div>

        {/* Main Hero Editorial Content tucked cleanly beneath the real Mandap Canopy */}
        <div className="relative z-20 -mt-5 sm:-mt-14 md:-mt-20 px-6 sm:px-20 md:px-28 pb-2 text-center my-auto flex flex-col items-center">
          {/* Authentic Traditional Lord Ganesha Artwork */}
          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={revealStage ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.9 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center mb-2 animate-gentle-float"
          >
            <div className="w-26 h-26 sm:w-34 sm:h-34 rounded-full border-2 border-[#D4AF37]/85 p-1 bg-[#FAF5E8] shadow-[0_8px_24px_rgba(212,175,55,0.32)] overflow-hidden">
              <img
                src={publicAsset('images/ganesha.jpg')}
                alt="॥ श्री गणेशाय नमः ॥"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover rounded-full mix-blend-multiply"
              />
            </div>
          </m.div>

          {/* Primary Invocation */}
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={revealStage ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-[#6B0F1A] mb-2"
          >
            {pick(primaryDeity.text)}
          </m.p>

          {/* Four Family Deities symmetrically paired */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 max-w-xl w-full mx-auto mb-2">
            {familyDeities.map((deity, index) => (
              <m.p
                key={deity.id}
                initial={{ opacity: 0, y: 10 }}
                animate={revealStage ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.55, delay: 0.2 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-sm sm:text-base font-semibold text-[#78550C] text-center"
              >
                {pick(deity.text)}
              </m.p>
            ))}
          </div>

          <div className="flex justify-center my-2 sm:my-2.5">
            <SectionDivider className="w-44 h-5" />
          </div>

          {/* Warm Invitation Badge */}
          <div className="inline-block rounded-full border border-[#D4AF37]/65 bg-[#FFFDF8]/95 px-4 py-1 text-xs font-semibold tracking-widest uppercase text-[#851824] mb-1.5">
            {t.welcome.badge}
          </div>

          {/* Hero Couple Calligraphic Crest */}
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={revealStage ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="my-1"
          >
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-[#4A0404] leading-tight">
              {pick(couple.groomFirstName)}{' '}
              <span className="gold-ink-text italic font-normal">&amp;</span>{' '}
              {pick(couple.brideFirstName)}
            </h1>
            <p className="mt-1.5 font-display text-sm sm:text-base font-semibold text-[#78550C]">
              {pick(muhurat.dateDisplay)} <span aria-hidden="true">•</span> {pick(muhurat.timeDisplay)}
            </p>
          </m.div>

          <p className="max-w-lg mx-auto text-xs sm:text-sm md:text-base text-[#5C372E] leading-relaxed mt-2">
            {t.welcome.introQuote}
          </p>

          {/* Gentle Scroll Down Indicator */}
          <m.a
            href="#wedding"
            aria-label={t.welcome.scrollCue}
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/55 bg-[#FFFDF8]/90 px-3 py-1 text-[11px] font-medium text-[#78550C] shadow-xs hover:bg-[#F6ECDA] transition-colors"
          >
            <span>{t.welcome.scrollCue}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#851824]" aria-hidden="true" />
          </m.a>
        </div>

        {/* Real Lush Floral & Hammered Copper Mangal Kalash Courtyard Base */}
        <div className="relative z-20 shrink-0 -mt-2">
          <FloralCourtyardFooter className="w-full" />
        </div>
      </div>
    </section>
  );
};
