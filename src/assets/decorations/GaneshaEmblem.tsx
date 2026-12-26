import React from 'react';

interface GaneshaEmblemProps {
  className?: string;
}

/**
 * Traditional Maharashtrian gold-embossed Shree Ganesha line-art emblem
 * crafted with sacred minimal strokes for crisp rendering at any DPI.
 */
export const GaneshaEmblem: React.FC<GaneshaEmblemProps> = ({ className = 'w-28 h-28' }) => {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ganeshGold" x1="25" y1="20" x2="155" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6E39C" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8F6711" />
        </linearGradient>
        <radialGradient id="ganeshAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.28" />
          <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Aura */}
      <circle cx="90" cy="90" r="82" fill="url(#ganeshAura)" />

      {/* Outer Ornamental Chakra Ring */}
      <circle cx="90" cy="90" r="74" stroke="url(#ganeshGold)" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.7" />
      <circle cx="90" cy="90" r="66" stroke="url(#ganeshGold)" strokeWidth="1.5" opacity="0.85" />

      {/* Mukut (Royal Crown) */}
      <path
        d="M72 48 C76 35 84 28 90 22 C96 28 104 35 108 48 Z"
        stroke="url(#ganeshGold)"
        strokeWidth="2.4"
        fill="rgba(212, 175, 55, 0.14)"
        strokeLinejoin="round"
      />
      <path d="M68 53 Q90 45 112 53" stroke="url(#ganeshGold)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="90" cy="18" r="2.6" fill="#D4AF37" />

      {/* Sacred Tilak */}
      <path d="M87 57 C88 61 92 61 93 57" stroke="#B31B26" strokeWidth="2" strokeLinecap="round" />
      <circle cx="90" cy="54" r="1.8" fill="#B31B26" />

      {/* Ears (Shurpakarna) */}
      <path
        d="M68 56 C50 56 42 71 47 86 C51 96 63 97 69 89"
        stroke="url(#ganeshGold)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="rgba(212, 175, 55, 0.08)"
      />
      <path
        d="M112 56 C130 56 138 71 133 86 C129 96 117 97 111 89"
        stroke="url(#ganeshGold)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="rgba(212, 175, 55, 0.08)"
      />

      {/* Forehead, Trunk (Vakratunda) & Eyes */}
      <path
        d="M69 57 C67 74 71 84 82 90 C90 94 94 103 91 112 C88 120 77 121 73 114 C70 110 74 104 79 107"
        stroke="url(#ganeshGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M111 57 C113 73 108 83 98 88"
        stroke="url(#ganeshGold)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M76 68 Q81 65 85 68" stroke="url(#ganeshGold)" strokeWidth="2" strokeLinecap="round" />
      <path d="M95 68 Q99 65 104 68" stroke="url(#ganeshGold)" strokeWidth="2" strokeLinecap="round" />

      {/* Shoulders & Sacred Body Arcs */}
      <path
        d="M64 96 C54 105 53 123 64 134 C76 144 104 144 116 134 C127 123 126 105 116 96"
        stroke="url(#ganeshGold)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Janeu / Sacred Sash */}
      <path d="M70 98 C82 112 96 122 114 130" stroke="#B31B26" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />

      {/* Lotus Pedestal */}
      <path
        d="M52 146 Q90 137 128 146 Q110 156 90 156 Q70 156 52 146 Z"
        stroke="url(#ganeshGold)"
        strokeWidth="2"
        fill="rgba(212, 175, 55, 0.14)"
      />
      <path d="M68 146 Q90 133 112 146" stroke="url(#ganeshGold)" strokeWidth="1.4" />
    </svg>
  );
};
