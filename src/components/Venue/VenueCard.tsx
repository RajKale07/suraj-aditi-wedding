import React from 'react';
import { MapPin, Navigation as NavigationIcon, ExternalLink } from 'lucide-react';
import { WeddingCard } from '../WeddingCard/WeddingCard';
import { SectionDivider, ToranGarland } from '../../assets/decorations/MaharashtrianOrnaments';
import { useLanguage } from '../../context/LanguageContext';
import { WEDDING_DATA } from '../../data/weddingData';
import { getGoogleMapsEmbedUrl, getGoogleMapsSearchUrl } from '../../utils/maps';

export const VenueCard: React.FC = () => {
  const { t, pick } = useLanguage();
  const { venue } = WEDDING_DATA;
  const mapsUrl = getGoogleMapsSearchUrl();
  const embedUrl = getGoogleMapsEmbedUrl();

  return (
    <WeddingCard showPaithaniBorder>
      <div className="-mx-4 -mt-6 sm:-mx-9 sm:-mt-9 mb-3">
        <ToranGarland className="w-full" />
      </div>

      <div className="text-center mb-5 sm:mb-6">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#4A0404] text-[#F6E39C] border border-[#D4AF37] mb-2.5 shadow-sm">
          <MapPin className="w-5 h-5" aria-hidden="true" />
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#6B0F1A]">
          {t.venue.heading}
        </h2>
        <p className="mt-1 text-xs sm:text-base text-[#5C372E]">{t.venue.subheading}</p>
        <div className="flex justify-center mt-2.5">
          <SectionDivider className="w-48 h-5" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
        {/* Address & Action Details */}
        <div className="h-full flex flex-col justify-center rounded-xl bg-[#FDF8EE] border border-[#D4AF37]/60 p-5 sm:p-6 text-center md:text-left shadow-xs">
          <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#78550C]">
            {t.venue.addressLabel}
          </span>
          <h3 className="font-display text-xl sm:text-3xl font-bold text-[#4A0404] mt-2 leading-snug">
            {pick(venue.name)}
          </h3>
          <address className="not-italic mt-2 text-sm sm:text-base text-[#5C372E] leading-relaxed">
            {pick(venue.addressLine1)}
            <br />
            {pick(venue.addressLine2)}
          </address>

          <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6B0F1A] to-[#4A0404] border border-[#D4AF37] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F6E39C] shadow-md hover:brightness-110 transition-all min-h-[44px]"
            >
              <NavigationIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.venue.getDirections}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Lazy-loaded Google Maps Query Frame */}
        <div className="rounded-xl border-2 border-[#D4AF37]/60 overflow-hidden bg-[#F6ECDA] shadow-inner aspect-[4/3] h-full">
          <iframe
            title={t.venue.mapTitle}
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </WeddingCard>
  );
};
