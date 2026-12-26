import React from 'react';
import { publicAsset } from '../../utils/assets';

/**
 * Embossed antique-gold botanical Koyari & lotus filigree pattern
 * for the left & right opening cover doors.
 */
export const EmbossedDoorPattern: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    viewBox="0 0 240 600"
    preserveAspectRatio="xMidYMid slice"
    className={`w-full h-full opacity-30 ${side === 'right' ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`doorGold-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F6E39C" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8F6711" />
      </linearGradient>
    </defs>
    {/* Subtle vertical vine & leaves */}
    <path
      d="M40 0 C70 90 15 160 55 245 C95 330 25 415 65 505 C85 550 55 585 45 600"
      stroke={`url(#doorGold-${side})`}
      strokeWidth="1.6"
      fill="none"
    />
    <path
      d="M150 40 C120 130 185 215 135 305 C95 385 170 470 130 560"
      stroke={`url(#doorGold-${side})`}
      strokeWidth="1.3"
      fill="none"
    />
    {/* Botanical leaves & koyari motifs */}
    {[75, 165, 255, 345, 435, 525].map((y, idx) => (
      <g key={y} transform={`translate(${idx % 2 === 0 ? 52 : 138}, ${y})`}>
        <path
          d="M0 0 C18 -14 34 -4 30 14 C16 20 2 12 0 0 Z"
          fill={`url(#doorGold-${side})`}
          fillOpacity="0.35"
          stroke={`url(#doorGold-${side})`}
          strokeWidth="1.1"
        />
        <path
          d="M0 4 C-16 -8 -28 2 -22 18 C-10 22 0 14 0 4 Z"
          fill={`url(#doorGold-${side})`}
          fillOpacity="0.22"
          stroke={`url(#doorGold-${side})`}
          strokeWidth="1"
        />
      </g>
    ))}
  </svg>
);

/**
 * Ornate Scalloped Foil Medallion Crest positioned on the center seam
 * of the cover doors (with embossed inner border and lotus motif).
 */
export const ScallopedMedallionSeal: React.FC<{
  title: string;
  subtitle?: string;
  className?: string;
}> = ({ title, subtitle, className = '' }) => (
  <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
    <svg
      viewBox="0 0 220 250"
      className="w-44 h-52 sm:w-52 sm:h-60 drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="medallionFrame" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9E9B0" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A6F14" />
        </linearGradient>
        <radialGradient id="medallionFace" cx="45%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="70%" stopColor="#F7ECD4" />
          <stop offset="100%" stopColor="#E9D6AC" />
        </radialGradient>
      </defs>

      {/* Ornate Scalloped Crest Shape */}
      <path
        d="M110 10 C128 10 135 22 150 28 C166 34 176 48 182 65 C189 83 196 104 196 125 C196 146 189 167 182 185 C176 202 166 216 150 222 C135 228 128 240 110 240 C92 240 85 228 70 222 C54 216 44 202 38 185 C31 167 24 146 24 125 C24 104 31 83 38 65 C44 48 54 34 70 28 C85 22 92 10 110 10 Z"
        fill="url(#medallionFace)"
        stroke="url(#medallionFrame)"
        strokeWidth="4.5"
      />
      <path
        d="M110 22 C125 22 132 32 145 37 C159 42 167 54 173 69 C179 86 184 105 184 125 C184 145 179 164 173 181 C167 196 159 208 145 213 C132 218 125 228 110 228 C95 228 88 218 75 213 C61 208 53 196 47 181 C41 164 36 145 36 125 C36 105 41 86 47 69 C53 54 61 42 75 37 C88 32 95 22 110 22 Z"
        fill="none"
        stroke="#851824"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      {/* Top & Bottom Decorative Lotus Bud */}
      <path d="M110 34 C114 42 114 48 110 54 C106 48 106 42 110 34 Z" fill="#B31B26" opacity="0.82" />
      <path d="M110 196 C114 202 114 208 110 216 C106 208 106 202 110 196 Z" fill="#B31B26" opacity="0.82" />
      <circle cx="110" cy="60" r="2" fill="#D4AF37" />
      <circle cx="110" cy="190" r="2" fill="#D4AF37" />
    </svg>

    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none gap-1">
      {subtitle && (
        <span className="font-display text-xs sm:text-sm font-semibold text-[#78550C] leading-snug">
          {subtitle}
        </span>
      )}
      <span className="font-display text-sm sm:text-base font-bold tracking-[0.12em] uppercase text-[#4A0404] leading-snug">
        {title}
      </span>
    </div>
  </div>
);

/**
 * Draped Royal Maroon & Gold Silk Curtain Column with delicate vertical
 * jasmine & marigold flower strands framing the sides of the Mandap.
 */
export const CurtainDrapePanel: React.FC<{
  side: 'left' | 'right';
  className?: string;
}> = ({ side, className = '' }) => (
  <svg
    viewBox="0 0 260 640"
    preserveAspectRatio="none"
    className={`${className} ${side === 'right' ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`silkPanel-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#320206" />
        <stop offset="18%" stopColor="#6D101B" />
        <stop offset="36%" stopColor="#430409" />
        <stop offset="54%" stopColor="#7A1320" />
        <stop offset="72%" stopColor="#48050B" />
        <stop offset="90%" stopColor="#6E0F1A" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>

    {/* Pleated Velvet Drape Body */}
    <path
      d="M0 0 L252 0 C222 140 202 260 218 390 C232 495 248 570 256 640 L0 640 Z"
      fill={`url(#silkPanel-${side})`}
    />
    {[35, 78, 122, 168, 208].map((x) => (
      <path
        key={x}
        d={`M${x} 0 Q${x - 16} 290 ${x + 12} 640`}
        stroke="#F6E39C"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        fill="none"
      />
    ))}
    {/* Hanging Jasmine & Marigold Garland Strand along inner drape edge */}
    {[60, 120, 180, 240, 300, 360, 420, 480, 540, 600].map((y, idx) => (
      <g key={y}>
        <circle cx={idx % 2 === 0 ? 226 : 234} cy={y} r={idx % 3 === 0 ? 7 : 5} fill={idx % 3 === 0 ? '#E67E22' : '#FFFDF5'} fillOpacity="0.88" />
        <circle cx={idx % 2 === 0 ? 226 : 234} cy={y} r="2" fill="#D4AF37" />
      </g>
    ))}
    {/* Antique Gold Inner Zari Trim */}
    <path
      d="M250 0 C220 140 200 260 216 390 C230 495 246 570 254 640"
      stroke="#D4AF37"
      strokeWidth="3.5"
      fill="none"
    />
  </svg>
);

/**
 * Real photorealistic Grand Royal Mandap Top Canopy (Samiana) with maroon & gold
 * silk drapes, fresh marigold garlands, white mogra jasmine, mango leaves & brass bells.
 */
export const MandapCanopyTop: React.FC<{ className?: string }> = ({ className = 'w-full' }) => (
  <div className={`relative w-full overflow-hidden select-none pointer-events-none ${className}`}>
    <img
      src={publicAsset('images/mandap-top.jpg')}
      alt=""
      loading="eager"
      decoding="async"
      aria-hidden="true"
      className="w-full h-auto block object-cover mix-blend-multiply"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
        maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
      }}
    />
  </div>
);

/**
 * Real photorealistic Maharashtrian Floral & Hammered Brass/Copper Mangal Kalash Courtyard
 * with fresh marigolds, roses, pink lotuses, white mogra jasmine, mango leaves & rangoli.
 */
export const FloralCourtyardFooter: React.FC<{ className?: string }> = ({
  className = 'w-full',
}) => (
  <div className={`relative w-full overflow-hidden select-none pointer-events-none ${className}`}>
    <img
      src={publicAsset('images/courtyard-kalash.jpg')}
      alt=""
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className="w-full h-auto block object-cover mix-blend-multiply"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
      }}
    />
  </div>
);

/**
 * Traditional Maharashtrian Brass Samai (Standing Oil Lamp) with warm flame
 * for authentic Indian wedding closing hospitality.
 */
export const MaharashtrianSamaiLamp: React.FC<{ className?: string }> = ({
  className = 'w-10 h-20 sm:w-12 sm:h-24',
}) => (
  <svg
    viewBox="0 0 60 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE58F" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#D68910" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="brassGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9A7214" />
        <stop offset="45%" stopColor="#F6E39C" />
        <stop offset="100%" stopColor="#8A610C" />
      </linearGradient>
    </defs>

    {/* Warm Lamp Aura */}
    <circle cx="30" cy="24" r="18" fill="url(#flameGlow)" />

    {/* Sacred Oil Flame */}
    <path d="M30 8 C34 15 35 21 30 26 C25 21 26 15 30 8 Z" fill="#F39C12" />
    <path d="M30 14 C32 18 32 22 30 25 C28 22 28 18 30 14 Z" fill="#FFFDF5" />

    {/* Top Kalash Finial */}
    <circle cx="30" cy="29" r="3" fill="url(#brassGold)" />
    {/* Shallow Oil Bowl (Panati) */}
    <path d="M12 36 Q30 46 48 36 L42 43 Q30 49 18 43 Z" fill="url(#brassGold)" stroke="#78550C" strokeWidth="1" />
    {/* Carved Pillar Stem */}
    <path d="M27 45 L33 45 L32 95 L28 95 Z" fill="url(#brassGold)" />
    <ellipse cx="30" cy="58" rx="6" ry="3" fill="url(#brassGold)" stroke="#78550C" strokeWidth="0.7" />
    <ellipse cx="30" cy="74" rx="5.5" ry="2.8" fill="url(#brassGold)" stroke="#78550C" strokeWidth="0.7" />
          {/* Pedestal Base */}
    <path d="M18 96 Q30 92 42 96 L48 107 Q30 112 12 107 Z" fill="url(#brassGold)" stroke="#78550C" strokeWidth="1" />
  </svg>
);

/**
 * Ornate Traditional Rangoli Medallion Divider placed between main sections
 * for rich Maharashtrian festive depth throughout the invitation.
 */
export const RangoliSeparator: React.FC<{ className?: string }> = ({
  className = 'w-72 sm:w-96 h-10',
}) => (
  <svg
    viewBox="0 0 400 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left & Right Filigree Lines */}
    <path d="M8 22 Q70 14 148 22" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.7" />
    <path d="M8 22 Q70 30 148 22" stroke="#851824" strokeWidth="0.9" strokeOpacity="0.4" />
    <path d="M392 22 Q330 14 252 22" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.7" />
    <path d="M392 22 Q330 30 252 22" stroke="#851824" strokeWidth="0.9" strokeOpacity="0.4" />

    {/* Side Kumkum & Haldi Dots */}
    <circle cx="48" cy="22" r="2.2" fill="#D68910" />
    <circle cx="96" cy="22" r="2.5" fill="#B31B26" opacity="0.8" />
    <circle cx="352" cy="22" r="2.2" fill="#D68910" />
    <circle cx="304" cy="22" r="2.5" fill="#B31B26" opacity="0.8" />

    {/* Center 8-petal Lotus Rangoli Star */}
    <circle cx="200" cy="22" r="17" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.85" />
    <path d="M200 6 C204 14 204 19 200 22 C196 19 196 14 200 6 Z" fill="#D4AF37" />
    <path d="M200 38 C204 30 204 25 200 22 C196 25 196 30 200 38 Z" fill="#D4AF37" />
    <path d="M184 22 C192 18 197 18 200 22 C197 26 192 26 184 22 Z" fill="#B31B26" opacity="0.85" />
    <path d="M216 22 C208 18 203 18 200 22 C203 26 208 26 216 22 Z" fill="#B31B26" opacity="0.85" />
    <circle cx="200" cy="22" r="3.4" fill="#F6E39C" stroke="#78550C" strokeWidth="1" />
  </svg>
);

/**
 * Real photorealistic Maharashtrian Mangal Kalash emblem in an antique gold halo ring.
 */
export const MangalKalashIcon: React.FC<{ className?: string }> = ({
  className = 'w-20 h-20 sm:w-24 sm:h-24',
}) => (
  <div
    className={`relative inline-flex items-center justify-center rounded-full border-2 border-[#D4AF37]/80 p-1 bg-[#FAF5E8] shadow-[0_8px_22px_rgba(212,175,55,0.3)] overflow-hidden ${className}`}
  >
    <img
      src={publicAsset('images/kalash-badge.jpg')}
      alt="मंगल कलश"
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover rounded-full mix-blend-multiply"
    />
  </div>
);
