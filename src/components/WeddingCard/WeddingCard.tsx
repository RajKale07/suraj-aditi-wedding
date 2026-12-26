import React from 'react';
import { m } from 'framer-motion';
import { CornerPaisley } from '../../assets/decorations/MaharashtrianOrnaments';

interface WeddingCardProps {
  children: React.ReactNode;
  className?: string;
  showPaithaniBorder?: boolean;
  delay?: number;
}

/**
 * Reusable royal Maharashtrian patrika frame with double gold borders,
 * Koyari corner ornaments, subtle inner arch tint, and silky GPU reveal.
 */
export const WeddingCard: React.FC<WeddingCardProps> = ({
  children,
  className = '',
  showPaithaniBorder = false,
  delay = 0,
}) => {
  return (
    <m.div
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FFFBF2] to-[#FAF1E0] border border-[#D4AF37]/75 shadow-[var(--shadow-card)] overflow-hidden ${className}`}
    >
      {showPaithaniBorder && <div className="paithani-border-strip w-full" aria-hidden="true" />}

      {/* Inner Double Gold Filigree Frames */}
      <div
        className="pointer-events-none absolute inset-2 sm:inset-3 rounded-xl border border-[#D4AF37]/40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-3 sm:inset-4 rounded-lg border border-[#851824]/15"
        aria-hidden="true"
      />

      {/* Four Corner Paisleys */}
      <CornerPaisley className="pointer-events-none absolute top-1.5 left-1.5 sm:top-2 sm:left-2 w-8 h-8 sm:w-11 sm:h-11 opacity-90" />
      <CornerPaisley className="pointer-events-none absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-8 h-8 sm:w-11 sm:h-11 -scale-x-100 opacity-90" />
      <CornerPaisley className="pointer-events-none absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 w-8 h-8 sm:w-11 sm:h-11 -scale-y-100 opacity-90" />
      <CornerPaisley className="pointer-events-none absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 w-8 h-8 sm:w-11 sm:h-11 -scale-x-100 -scale-y-100 opacity-90" />

      <div className="relative z-10 px-4 py-6 sm:px-9 sm:py-9">{children}</div>
    </m.div>
  );
};
