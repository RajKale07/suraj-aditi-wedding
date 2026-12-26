import React, { useState, useEffect, useRef } from 'react';
import { m, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, Languages } from 'lucide-react';
import {
  EmbossedDoorPattern,
  ScallopedMedallionSeal,
  CurtainDrapePanel,
} from '../../assets/decorations/RoyalTemplateArt';
import { useLanguage } from '../../context/LanguageContext';
import { useAudioPlayer } from '../../context/AudioContext';

interface EnvelopeOpeningProps {
  onDoorsStartOpening?: () => void;
  onOpenComplete: () => void;
}

type OpeningPhase = 'sealed' | 'unsealing' | 'curtainsParting' | 'done';

export const EnvelopeOpening: React.FC<EnvelopeOpeningProps> = ({
  onDoorsStartOpening,
  onOpenComplete,
}) => {
  const { lang, setLang, t } = useLanguage();
  const { startAudioAfterInteraction } = useAudioPlayer();
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<OpeningPhase>('sealed');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSelectLanguage = (chosen: 'mr' | 'en') => {
    setLang(chosen);
    // Start wedding song immediately on first language tap as well
    startAudioAfterInteraction();
  };

  const handleOpen = () => {
    if (phase !== 'sealed') return;

    // Unlock wedding audio directly inside user click gesture
    startAudioAfterInteraction();
    onDoorsStartOpening?.();

    if (prefersReducedMotion) {
      setPhase('done');
      onOpenComplete();
      return;
    }

    setPhase('unsealing');

    const t1 = window.setTimeout(() => {
      setPhase('curtainsParting');
    }, 620);

    const t2 = window.setTimeout(() => {
      setPhase('done');
      onOpenComplete();
    }, 1820);

    timersRef.current.push(t1, t2);
  };

  const doorsOpen = phase === 'unsealing' || phase === 'curtainsParting';
  const curtainsOpen = phase === 'curtainsParting';

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <m.div
          key="royal-doors-stage"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.envelope.openButton}
        >
          {/* LAYER 1 (Underneath Doors): Pleated Royal Velvet Curtain Stage */}
          <div className="absolute inset-0 pointer-events-none flex">
            <m.div
              initial={{ x: '0%', scaleX: 1 }}
              animate={curtainsOpen ? { x: '-96%', scaleX: 0.42 } : { x: '0%', scaleX: 1 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="w-1/2 h-full"
            >
              <CurtainDrapePanel side="left" className="w-full h-full" />
            </m.div>

            <m.div
              initial={{ x: '0%', scaleX: 1 }}
              animate={curtainsOpen ? { x: '96%', scaleX: 0.42 } : { x: '0%', scaleX: 1 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'right center' }}
              className="w-1/2 h-full"
            >
              <CurtainDrapePanel side="right" className="w-full h-full" />
            </m.div>
          </div>

          {/* LAYER 2 (Foreground): Embossed Royal Maroon & Gold Pocket Doors */}
          <div className="absolute inset-0 flex pointer-events-none">
            <m.div
              initial={{ x: '0%' }}
              animate={doorsOpen ? { x: '-103%' } : { x: '0%' }}
              transition={{ duration: 0.98, delay: 0.12, ease: [0.65, 0, 0.25, 1] }}
              className="relative w-1/2 h-full bg-gradient-to-br from-[#5C0914] via-[#450309] to-[#2B0205] border-r-2 border-[#D4AF37]/80 shadow-[12px_0_40px_rgba(0,0,0,0.55)] overflow-hidden"
            >
              <EmbossedDoorPattern side="left" />
              <div
                className="absolute inset-y-3 left-3 right-1.5 sm:inset-y-4 sm:left-4 sm:right-2 border border-[#D4AF37]/25 rounded-l-xl"
                aria-hidden="true"
              />
            </m.div>

            <m.div
              initial={{ x: '0%' }}
              animate={doorsOpen ? { x: '103%' } : { x: '0%' }}
              transition={{ duration: 0.98, delay: 0.12, ease: [0.65, 0, 0.25, 1] }}
              className="relative w-1/2 h-full bg-gradient-to-bl from-[#5C0914] via-[#450309] to-[#2B0205] border-l-2 border-[#D4AF37]/80 shadow-[-12px_0_40px_rgba(0,0,0,0.55)] overflow-hidden"
            >
              <EmbossedDoorPattern side="right" />
              <div
                className="absolute inset-y-3 right-3 left-1.5 sm:inset-y-4 sm:right-4 sm:left-2 border border-[#D4AF37]/25 rounded-r-xl"
                aria-hidden="true"
              />
            </m.div>
          </div>

          {/* Center Vertical Silk Cord + Language Selection + Medallion Open Experience */}
          <m.div
            animate={doorsOpen ? { opacity: 0, scale: 1.05 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 w-full h-full flex flex-col items-center justify-between py-5 px-4 text-center"
          >
            {/* Top Centered Sacred Invocation */}
            <div className="relative z-30">
              <p className="font-display text-sm sm:text-base text-[#F6E39C] bg-[#320307]/85 border border-[#D4AF37]/50 rounded-full px-4 py-1.5 shadow-md">
                {t.envelope.invocation}
              </p>
            </div>

            {/* Center Content */}
            <div className="relative flex flex-col items-center justify-center my-auto w-full max-w-sm">
              {/* Vertical Gold Silk Ribbon */}
              <div
                className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-[#9A6F14]/30 via-[#F6E39C]/90 to-[#9A6F14]/30 shadow-[0_0_12px_rgba(212,175,55,0.5)]"
                aria-hidden="true"
              />

              <p className="relative z-30 mb-2 rounded-full bg-[#320307]/88 border border-[#D4AF37]/50 px-4 py-1 text-xs sm:text-sm font-medium text-[#EBD282] tracking-wider uppercase shadow-sm">
                {t.envelope.invited}
              </p>

              <m.button
                type="button"
                onClick={handleOpen}
                disabled={phase !== 'sealed'}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                animate={prefersReducedMotion || doorsOpen ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-30 group cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F6E39C]/70 rounded-full"
              >
                <span
                  className="pointer-events-none absolute -inset-3 rounded-full bg-[#D4AF37]/20 blur-md group-hover:bg-[#D4AF37]/35 transition-colors"
                  aria-hidden="true"
                />

                <ScallopedMedallionSeal
                  subtitle={t.envelope.coupleDisplay}
                  title={t.envelope.tapShort}
                />
              </m.button>

              {/* Explicit Starting Language Selection Card on Cover Screen */}
              <div className="relative z-30 mt-3 w-full rounded-2xl bg-[#320307]/90 border border-[#D4AF37]/55 p-3.5 shadow-xl backdrop-blur-xs">
                <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#F6E39C] mb-2.5">
                  <Languages className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{t.envelope.chooseLanguagePrompt}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectLanguage('mr')}
                    aria-pressed={lang === 'mr'}
                    className={`rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[42px] ${
                      lang === 'mr'
                        ? 'bg-gradient-to-r from-[#F6E39C] to-[#D4AF37] text-[#320307] shadow-md'
                        : 'bg-[#4A0404] text-[#FDF8EE] border border-[#D4AF37]/40 hover:border-[#D4AF37]'
                    }`}
                  >
                    {t.envelope.continueMarathi}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectLanguage('en')}
                    aria-pressed={lang === 'en'}
                    className={`rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[42px] ${
                      lang === 'en'
                        ? 'bg-gradient-to-r from-[#F6E39C] to-[#D4AF37] text-[#320307] shadow-md'
                        : 'bg-[#4A0404] text-[#FDF8EE] border border-[#D4AF37]/40 hover:border-[#D4AF37]'
                    }`}
                  >
                    {t.envelope.continueEnglish}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleOpen}
                  disabled={phase !== 'sealed'}
                  className="mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EBD282] via-[#D4AF37] to-[#B8891F] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#320307] shadow-md hover:brightness-105 transition-all cursor-pointer min-h-[44px]"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>{t.envelope.openButton}</span>
                </button>
              </div>
            </div>

            {/* Bottom Date Pill */}
            <p className="relative z-30 font-display text-xs sm:text-sm text-[#EBD282] bg-[#320307]/85 border border-[#D4AF37]/45 rounded-full px-4 py-1.5">
              {t.envelope.subline}
            </p>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
};
