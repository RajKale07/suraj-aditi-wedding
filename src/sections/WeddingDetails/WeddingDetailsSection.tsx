import React from 'react';
import { WeddingCard } from '../../components/WeddingCard/WeddingCard';
import { CountdownTimer } from '../../components/Countdown/CountdownTimer';
import {
  SectionDivider,
  TempleArchHeader,
  ToranGarland,
} from '../../assets/decorations/MaharashtrianOrnaments';
import {
  MangalKalashIcon,
  FloralCourtyardFooter,
} from '../../assets/decorations/RoyalTemplateArt';
import { useLanguage } from '../../context/LanguageContext';

export const WeddingDetailsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="countdown" className="py-5 sm:py-8 px-4 pb-20">
      <div className="max-w-4xl mx-auto">
        <WeddingCard showPaithaniBorder>
          {/* Decorative Top Real Floral Toran & Peshwai Arch */}
          <div className="-mx-4 -mt-6 sm:-mx-9 sm:-mt-9 mb-2">
            <ToranGarland className="w-full" />
          </div>

          <div className="flex justify-center mb-1.5">
            <TempleArchHeader className="w-full max-w-xs h-8 sm:h-10" />
          </div>

          <div className="text-center mb-5 sm:mb-6">
            <div className="flex justify-center mb-2">
              <MangalKalashIcon className="w-20 h-20 sm:w-24 sm:h-24" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#6B0F1A]">
              {t.countdown.heading}
            </h2>
            <p className="mt-1 text-xs sm:text-base text-[#5C372E]">
              {t.countdown.subheading}
            </p>
            <div className="flex justify-center mt-2.5">
              <SectionDivider className="w-48 h-5" />
            </div>
          </div>

          <CountdownTimer />

          {/* Grand Real Floral & Hammered Copper Mangal Kalash Finale Base */}
          <div className="-mx-4 -mb-6 sm:-mx-9 sm:-mb-9 mt-6">
            <FloralCourtyardFooter className="w-full" />
          </div>
        </WeddingCard>
      </div>
    </section>
  );
};
