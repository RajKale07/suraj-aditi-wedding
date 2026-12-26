import React from 'react';
import { m } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles, Heart, Utensils } from 'lucide-react';
import { WEDDING_DATA, type WeddingEvent } from '../../data/weddingData';
import {
  SectionDivider,
  CornerPaisley,
  ToranGarland,
} from '../../assets/decorations/MaharashtrianOrnaments';
import { MangalKalashIcon } from '../../assets/decorations/RoyalTemplateArt';
import { WeddingCard } from '../../components/WeddingCard/WeddingCard';
import { useLanguage } from '../../context/LanguageContext';

const ACCENT_META: Record<
  WeddingEvent['accent'],
  {
    headerBg: string;
    cardBorder: string;
    iconRing: string;
    Icon: React.FC<{ className?: string }>;
  }
> = {
  haldi: {
    headerBg: 'bg-gradient-to-r from-[#8E5805] via-[#C58724] to-[#8E5805] text-[#FFFDF8]',
    cardBorder: 'border-[#D68910]/70',
    iconRing: 'bg-[#D68910]/15 text-[#8E5805] border-[#D68910]/60',
    Icon: Sparkles,
  },
  vivah: {
    headerBg: 'bg-gradient-to-r from-[#4A0404] via-[#801222] to-[#4A0404] text-[#F6E39C]',
    cardBorder: 'border-[#851824] ring-2 ring-[#D4AF37]/45',
    iconRing: 'bg-[#4A0404] text-[#F6E39C] border-[#D4AF37]',
    Icon: Heart,
  },
  bhojan: {
    headerBg: 'bg-gradient-to-r from-[#164234] via-[#1E5C49] to-[#164234] text-[#FFFDF8]',
    cardBorder: 'border-[#1C5443]/70',
    iconRing: 'bg-[#1C5443]/15 text-[#1C5443] border-[#1C5443]/60',
    Icon: Utensils,
  },
};

export const EventsSection: React.FC = () => {
  const { t, pick } = useLanguage();

  return (
    <section id="events" className="py-5 sm:py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <WeddingCard showPaithaniBorder>
          <div className="-mx-4 -mt-6 sm:-mx-9 sm:-mt-9 mb-2">
            <ToranGarland className="w-full" />
          </div>

          {/* Section Header with Prominent Real Mangal Kalash */}
          <div className="text-center mb-7 sm:mb-9">
            <div className="flex justify-center mb-2">
              <MangalKalashIcon className="w-20 h-20 sm:w-24 sm:h-24" />
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#6B0F1A]">
              {t.events.heading}
            </h2>
            <p className="mt-1 text-xs sm:text-base text-[#5C372E]">{t.events.subheading}</p>
            <div className="flex justify-center mt-3">
              <SectionDivider className="w-48 h-6" />
            </div>
          </div>

          {/* Structured Royal Boxes: Date Band -> Occasion -> Time Box -> Venue */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {WEDDING_DATA.events.map((event, index) => {
              const meta = ACCENT_META[event.accent];
              const Icon = meta.Icon;

              return (
                <m.article
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#FBF3E4] border-2 ${meta.cardBorder} shadow-md overflow-hidden`}
                >
                  {/* Top Coloured Date Band */}
                  <div className={`px-4 py-2.5 text-center border-b border-[#D4AF37]/60 ${meta.headerBg}`}>
                    <div className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold">
                      <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {pick(event.dayShort)}, {pick(event.dateDisplay)}
                      </span>
                    </div>
                  </div>

                  {/* Subtle Inner Corner Filigree */}
                  <CornerPaisley className="pointer-events-none absolute bottom-1 left-1 w-6 h-6 -scale-y-100 opacity-55" />
                  <CornerPaisley className="pointer-events-none absolute bottom-1 right-1 w-6 h-6 -scale-x-100 -scale-y-100 opacity-55" />

                  <div className="relative z-10 p-5 flex-1 flex flex-col justify-between text-center">
                    <div>
                      <div className="flex justify-center mb-3">
                        <span
                          className={`inline-flex items-center justify-center w-11 h-11 rounded-full border shadow-xs ${meta.iconRing}`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                      </div>

                      {event.featured && (
                        <span className="inline-block mb-1.5 rounded-full bg-[#B31B26]/12 border border-[#B31B26]/35 px-3 py-0.5 text-[11px] font-semibold text-[#6B0F1A]">
                          {t.events.mainMuhuratTag}
                        </span>
                      )}

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4A0404]">
                        {pick(event.title)}
                      </h3>

                      <p className="mt-1 text-xs sm:text-sm text-[#7A5449]">
                        {pick(event.subtitle)}
                      </p>
                    </div>

                    {/* Structured Inner Time & Venue Box */}
                    <div className="mt-4 space-y-2.5">
                      <div className="rounded-xl bg-gradient-to-b from-[#FAF1E0] to-[#F1DFBE] border border-[#D4AF37]/75 px-3 py-2.5 shadow-inner">
                        <span className="block text-[11px] font-semibold uppercase text-[#78550C]">
                          {t.events.timeLabel}
                        </span>
                        <div className="mt-0.5 inline-flex items-center justify-center gap-1.5 font-display text-base sm:text-lg font-bold text-[#4A0404]">
                          <Clock className="w-4 h-4 text-[#851824] shrink-0" aria-hidden="true" />
                          <span>{pick(event.timeDisplay)}</span>
                        </div>
                      </div>

                      <div className="flex items-start justify-center gap-1.5 text-xs text-[#5C372E] px-1 pt-1">
                        <MapPin className="w-3.5 h-3.5 text-[#9F781C] shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="leading-snug">{pick(event.venueNote)}</span>
                      </div>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </div>
        </WeddingCard>
      </div>
    </section>
  );
};
