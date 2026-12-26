import React from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { CalendarHeart } from 'lucide-react';
import { useCountdown } from '../../hooks/useCountdown';
import { useLanguage } from '../../context/LanguageContext';
import { WEDDING_DATA } from '../../data/weddingData';

function formatTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

export const CountdownTimer: React.FC = () => {
  const { t } = useLanguage();
  const { days, hours, minutes, seconds, isComplete } = useCountdown(WEDDING_DATA.muhurat.targetIso);

  if (isComplete) {
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl bg-gradient-to-b from-[#6B0F1A] to-[#4A0404] border-2 border-[#D4AF37] p-6 sm:p-8 text-center text-[#FDF8EE] shadow-xl"
      >
        <CalendarHeart className="w-10 h-10 text-[#F6E39C] mx-auto mb-3" aria-hidden="true" />
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F6E39C]">
          {t.countdown.weddingDayTitle}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[#FDF8EE]/90 max-w-xl mx-auto">
          {t.countdown.weddingDaySubtitle}
        </p>
      </m.div>
    );
  }

  const units = [
    { key: 'days', value: days, label: t.countdown.days },
    { key: 'hours', value: hours, label: t.countdown.hours },
    { key: 'minutes', value: minutes, label: t.countdown.minutes },
    { key: 'seconds', value: seconds, label: t.countdown.seconds },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Sleek single-row 4-column countdown across mobile and desktop */}
      <div
        className="grid grid-cols-4 gap-2 sm:gap-4 max-w-2xl mx-auto"
        role="timer"
        aria-live="off"
        aria-label={t.countdown.heading}
      >
        {units.map((unit) => {
          const display = formatTwoDigits(unit.value);
          return (
            <div
              key={unit.key}
              className="relative rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#5E0A14] to-[#360308] border border-[#D4AF37]/75 px-1.5 py-3.5 sm:px-3 sm:py-6 text-center shadow-lg overflow-hidden"
            >
              <div
                className="pointer-events-none absolute inset-1 sm:inset-1.5 rounded-lg sm:rounded-xl border border-[#D4AF37]/25"
                aria-hidden="true"
              />
              <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                  key={display}
                  initial={{ y: -8, opacity: 0.4 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 8, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="block font-display text-2xl sm:text-4xl md:text-5xl font-bold text-[#F6E39C] tabular-nums leading-none"
                >
                  {display}
                </m.span>
              </AnimatePresence>
              <span className="mt-1.5 block text-[11px] sm:text-sm font-medium uppercase text-[#EBD282]/90">
                {unit.label}
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-center text-xs sm:text-sm font-medium text-[#78550C]">
        {t.countdown.muhuratBadge}
      </p>
    </div>
  );
};
