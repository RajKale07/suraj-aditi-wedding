import React from 'react';

interface MandalaBgProps {
  className?: string;
  color?: string;
}

/**
 * Lightweight 12-petal geometric mandala for subtle rotating backdrop accents.
 */
export const MandalaBg: React.FC<MandalaBgProps> = ({
  className = 'w-72 h-72',
  color = '#D4AF37',
}) => {
  const petals = Array.from({ length: 12 }, (_, idx) => idx * 30);

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="110" stroke={color} strokeWidth="0.9" strokeDasharray="3 5" opacity="0.55" />
      <circle cx="120" cy="120" r="92" stroke={color} strokeWidth="1" opacity="0.65" />
      <circle cx="120" cy="120" r="64" stroke={color} strokeWidth="0.8" strokeDasharray="2 4" opacity="0.6" />
      <circle cx="120" cy="120" r="34" stroke={color} strokeWidth="1" opacity="0.7" />

      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 28 C128 45 128 60 120 74 C112 60 112 45 120 28 Z"
            stroke={color}
            strokeWidth="1"
            opacity="0.7"
          />
          <path
            d="M120 74 C124 88 124 98 120 108 C116 98 116 88 120 74 Z"
            stroke={color}
            strokeWidth="0.8"
            opacity="0.55"
          />
          <circle cx="120" cy="18" r="2.2" fill={color} opacity="0.7" />
        </g>
      ))}
    </svg>
  );
};
