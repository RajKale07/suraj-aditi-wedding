import React from 'react';
import { publicAsset } from '../../utils/assets';

/**
 * Maharashtrian Peshwai Kaman (Cusped Arch) top border ornament.
 */
export const TempleArchHeader: React.FC<{ className?: string }> = ({ className = 'w-full max-w-md h-12' }) => (
  <svg
    viewBox="0 0 420 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 46 Q45 46 68 32 Q95 16 125 26 Q155 8 185 18 Q200 4 210 4 Q220 4 235 18 Q265 8 295 26 Q325 16 352 32 Q375 46 410 46"
      stroke="#D4AF37"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M28 46 Q62 44 84 34 Q112 22 140 29 Q170 15 210 11 Q250 15 280 29 Q308 22 336 34 Q358 44 392 46"
      stroke="#851824"
      strokeWidth="1"
      strokeOpacity="0.45"
      strokeLinecap="round"
    />
    <circle cx="210" cy="4" r="3" fill="#D4AF37" />
    <circle cx="155" cy="12" r="2" fill="#B31B26" opacity="0.7" />
    <circle cx="265" cy="12" r="2" fill="#B31B26" opacity="0.7" />
  </svg>
);

/**
 * Symmetrical Corner Paisley (Koyari) ornament for WeddingCard corners.
 */
export const CornerPaisley: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6 6 L54 6 M6 6 L6 54"
      stroke="#D4AF37"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M12 12 C26 12 36 18 36 28 C36 34 31 38 25 36 C21 34 21 29 25 27 C28 26 30 28 29 30"
      stroke="#D4AF37"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M12 12 C12 26 18 36 28 36"
      stroke="#851824"
      strokeWidth="1"
      strokeOpacity="0.45"
      strokeLinecap="round"
    />
    <circle cx="12" cy="12" r="2.5" fill="#D4AF37" />
    <circle cx="44" cy="12" r="1.5" fill="#D4AF37" />
    <circle cx="12" cy="44" r="1.5" fill="#D4AF37" />
  </svg>
);

/**
 * Traditional Lotus & Filigree Section Divider.
 */
export const SectionDivider: React.FC<{ className?: string }> = ({ className = 'w-64 h-8' }) => (
  <svg
    viewBox="0 0 280 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="12" y1="16" x2="112" y2="16" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.7" />
    <line x1="168" y1="16" x2="268" y2="16" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.7" />
    <circle cx="106" cy="16" r="2" fill="#D4AF37" />
    <circle cx="174" cy="16" r="2" fill="#D4AF37" />
    <path
      d="M140 6 C144 12 146 16 140 24 C134 16 136 12 140 6 Z"
      fill="#D4AF37"
      fillOpacity="0.85"
    />
    <path
      d="M132 13 C127 14 125 18 128 22 C131 23 135 21 136 18 Z"
      fill="#B31B26"
      fillOpacity="0.75"
    />
    <path
      d="M148 13 C153 14 155 18 152 22 C149 23 145 21 144 18 Z"
      fill="#B31B26"
      fillOpacity="0.75"
    />
  </svg>
);

/**
 * Real photorealistic Mango-leaf, Marigold, Rose & Mogra Toran Garland
 * festooned cleanly at the top of Maharashtrian wedding cards.
 */
export const ToranGarland: React.FC<{ className?: string }> = ({ className = 'w-full' }) => (
  <div className={`relative w-full overflow-hidden select-none pointer-events-none ${className}`}>
    <img
      src={publicAsset('images/floral-toran.jpg')}
      alt=""
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className="w-full h-auto block object-cover mix-blend-multiply"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
        maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
      }}
    />
  </div>
);

/**
 * Royal Wax Seal Medallion for the Envelope Opening.
 */
export const WaxSeal: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="waxGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#9A1B2A" />
        <stop offset="55%" stopColor="#5E0812" />
        <stop offset="100%" stopColor="#320307" />
      </radialGradient>
      <linearGradient id="sealRim" x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F6E39C" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#946D14" />
      </linearGradient>
    </defs>
    {/* Organic Scalloped Wax Outer Shape */}
    <path
      d="M50 4 C58 5 64 9 71 10 C78 11 85 17 89 24 C92 31 96 38 95 47 C96 56 93 64 89 71 C85 78 78 85 71 89 C63 93 56 96 48 95 C40 96 32 93 25 89 C18 85 12 78 9 70 C5 63 4 55 5 47 C5 38 8 30 13 23 C18 16 24 11 32 9 C39 6 43 4 50 4 Z"
      fill="url(#waxGrad)"
      stroke="url(#sealRim)"
      strokeWidth="2"
    />
    <circle cx="50" cy="50" r="32" stroke="url(#sealRim)" strokeWidth="1.5" strokeDasharray="2 2" />
    <circle cx="50" cy="50" r="27" stroke="url(#sealRim)" strokeWidth="0.9" opacity="0.8" />
    {/* Sacred Devanagari "शुभ" or Kalash-Lotus Motif */}
    <path
      d="M50 28 C54 35 56 41 50 48 C44 41 46 35 50 28 Z"
      fill="url(#sealRim)"
    />
    <path
      d="M41 39 C34 40 31 46 35 51 C39 53 45 50 46 46 Z"
      fill="url(#sealRim)"
      opacity="0.85"
    />
    <path
      d="M59 39 C66 40 69 46 65 51 C61 53 55 50 54 46 Z"
      fill="url(#sealRim)"
      opacity="0.85"
    />
    <path d="M36 56 Q50 61 64 56 L60 69 Q50 73 40 69 Z" fill="url(#sealRim)" />
    <circle cx="50" cy="23" r="2" fill="#F6E39C" />
  </svg>
);

/**
 * Dignified Maharashtrian Couple Traditional Crest (Mundavalya, Pheta & Nath symbolism)
 * Used as tasteful cultural illustration without inventing human faces.
 */
export const CoupleTraditionalMotif: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="70" cy="70" r="64" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
    <circle cx="70" cy="70" r="56" stroke="#851824" strokeWidth="1" strokeOpacity="0.3" />
    {/* Interlocking Sacred Rings / Mangalsutra & Kalash Symbolism */}
    <circle cx="56" cy="68" r="22" stroke="#D4AF37" strokeWidth="2.2" />
    <circle cx="84" cy="68" r="22" stroke="#B31B26" strokeWidth="2.2" strokeOpacity="0.82" />
    {/* Top Mundavalya Pearl Strings */}
    <path d="M40 42 Q70 28 100 42" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="2 3" />
    <circle cx="50" cy="37" r="2" fill="#D4AF37" />
    <circle cx="70" cy="33" r="2.5" fill="#B31B26" />
    <circle cx="90" cy="37" r="2" fill="#D4AF37" />
    {/* Center Sacred Knot / Lotus */}
    <path d="M70 56 C74 63 74 73 70 80 C66 73 66 63 70 56 Z" fill="#D4AF37" />
    <path d="M46 98 Q70 108 94 98" stroke="#D4AF37" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);
