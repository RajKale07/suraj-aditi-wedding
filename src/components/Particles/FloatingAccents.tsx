import React from 'react';

interface FloatingAccentsProps {
  variant?: 'gold-only' | 'petals-and-gold';
  density?: 'subtle' | 'celebration';
}

const GOLD_MOTES = [
  { left: '6%', top: '16%', size: 5, duration: '5.2s', delay: '0s' },
  { left: '15%', top: '68%', size: 4, duration: '6.0s', delay: '1.1s' },
  { left: '24%', top: '28%', size: 6, duration: '4.8s', delay: '0.7s' },
  { left: '35%', top: '80%', size: 4, duration: '5.6s', delay: '2.0s' },
  { left: '47%', top: '42%', size: 4, duration: '6.3s', delay: '1.4s' },
  { left: '58%', top: '20%', size: 5, duration: '6.2s', delay: '0.4s' },
  { left: '69%', top: '64%', size: 6, duration: '5.0s', delay: '1.7s' },
  { left: '79%', top: '32%', size: 4, duration: '5.8s', delay: '0.9s' },
  { left: '89%', top: '76%', size: 5, duration: '4.9s', delay: '2.4s' },
  { left: '94%', top: '44%', size: 4, duration: '5.5s', delay: '1.9s' },
];

type FallingFlower = {
  kind: 'marigold' | 'jasmine' | 'rosePetal' | 'lotusPetal';
  left: string;
  duration: string;
  delay: string;
  drift: string;
  spin: string;
  sizeClass: string;
  colorPrimary: string;
  colorSecondary: string;
};

const FALLING_FLOWERS: FallingFlower[] = [
  { kind: 'marigold', left: '4%', duration: '14s', delay: '0s', drift: '28px', spin: '240deg', sizeClass: 'w-4 h-4', colorPrimary: '#F39C12', colorSecondary: '#D35400' },
  { kind: 'rosePetal', left: '9%', duration: '11.8s', delay: '1.8s', drift: '-22px', spin: '290deg', sizeClass: 'w-3.5 h-4', colorPrimary: '#C0392B', colorSecondary: '#921B22' },
  { kind: 'jasmine', left: '14%', duration: '15.2s', delay: '4.2s', drift: '24px', spin: '210deg', sizeClass: 'w-3.5 h-3.5', colorPrimary: '#FFFDF5', colorSecondary: '#F6E39C' },
  { kind: 'lotusPetal', left: '19%', duration: '12.6s', delay: '0.8s', drift: '-26px', spin: '260deg', sizeClass: 'w-3.5 h-4.5', colorPrimary: '#E88CA5', colorSecondary: '#C94C6D' },
  { kind: 'marigold', left: '24%', duration: '16s', delay: '6.0s', drift: '22px', spin: '310deg', sizeClass: 'w-4 h-4', colorPrimary: '#F5B041', colorSecondary: '#D68910' },
  { kind: 'rosePetal', left: '29%', duration: '13.2s', delay: '3.1s', drift: '-18px', spin: '230deg', sizeClass: 'w-3 h-4', colorPrimary: '#B31B26', colorSecondary: '#7B1018' },
  { kind: 'jasmine', left: '34%', duration: '14.8s', delay: '7.8s', drift: '26px', spin: '250deg', sizeClass: 'w-3.5 h-3.5', colorPrimary: '#FFF8E7', colorSecondary: '#EBD282' },
  { kind: 'marigold', left: '39%', duration: '13.8s', delay: '2.4s', drift: '-24px', spin: '280deg', sizeClass: 'w-3.5 h-3.5', colorPrimary: '#E67E22', colorSecondary: '#BA4A00' },
  { kind: 'rosePetal', left: '44%', duration: '12.2s', delay: '5.3s', drift: '20px', spin: '300deg', sizeClass: 'w-3.5 h-4', colorPrimary: '#C0392B', colorSecondary: '#921B22' },
  { kind: 'jasmine', left: '49%', duration: '15.4s', delay: '0.4s', drift: '-20px', spin: '220deg', sizeClass: 'w-3.5 h-3.5', colorPrimary: '#FFFDF5', colorSecondary: '#F6E39C' },
  { kind: 'lotusPetal', left: '54%', duration: '13.0s', delay: '4.7s', drift: '24px', spin: '270deg', sizeClass: 'w-3.5 h-4.5', colorPrimary: '#F1A8BC', colorSecondary: '#D15B7C' },
  { kind: 'marigold', left: '59%', duration: '16.2s', delay: '2.9s', drift: '-26px', spin: '260deg', sizeClass: 'w-4 h-4', colorPrimary: '#F39C12', colorSecondary: '#D35400' },
  { kind: 'rosePetal', left: '64%', duration: '12.4s', delay: '6.8s', drift: '18px', spin: '240deg', sizeClass: 'w-3.5 h-4', colorPrimary: '#B31B26', colorSecondary: '#7B1018' },
  { kind: 'jasmine', left: '69%', duration: '14.5s', delay: '1.3s', drift: '-18px', spin: '210deg', sizeClass: 'w-3.5 h-3.5', colorPrimary: '#FFF8E7', colorSecondary: '#EBD282' },
  { kind: 'marigold', left: '74%', duration: '15.6s', delay: '8.2s', drift: '24px', spin: '295deg', sizeClass: 'w-4 h-4', colorPrimary: '#F5B041', colorSecondary: '#D68910' },
  { kind: 'rosePetal', left: '79%', duration: '11.9s', delay: '3.9s', drift: '-22px', spin: '265deg', sizeClass: 'w-3 h-4', colorPrimary: '#C0392B', colorSecondary: '#921B22' },
  { kind: 'lotusPetal', left: '84%', duration: '14.2s', delay: '5.8s', drift: '20px', spin: '235deg', sizeClass: 'w-3.5 h-4.5', colorPrimary: '#E88CA5', colorSecondary: '#C94C6D' },
  { kind: 'jasmine', left: '89%', duration: '15.0s', delay: '2.1s', drift: '-24px', spin: '275deg', sizeClass: 'w-3.5 h-3.5', colorPrimary: '#FFFDF5', colorSecondary: '#F6E39C' },
  { kind: 'marigold', left: '93%', duration: '13.6s', delay: '7.1s', drift: '-18px', spin: '285deg', sizeClass: 'w-4 h-4', colorPrimary: '#E67E22', colorSecondary: '#BA4A00' },
  { kind: 'rosePetal', left: '16%', duration: '13.5s', delay: '9.4s', drift: '22px', spin: '250deg', sizeClass: 'w-3.5 h-4', colorPrimary: '#B31B26', colorSecondary: '#7B1018' },
  { kind: 'jasmine', left: '42%', duration: '14.9s', delay: '8.8s', drift: '-16px', spin: '215deg', sizeClass: 'w-3.5 h-3.5', colorPrimary: '#FFFDF5', colorSecondary: '#F6E39C' },
  { kind: 'marigold', left: '66%', duration: '15.1s', delay: '10.1s', drift: '20px', spin: '305deg', sizeClass: 'w-3.5 h-3.5', colorPrimary: '#F39C12', colorSecondary: '#D35400' },
  { kind: 'lotusPetal', left: '82%', duration: '12.9s', delay: '9.7s', drift: '-20px', spin: '245deg', sizeClass: 'w-3.5 h-4.5', colorPrimary: '#F1A8BC', colorSecondary: '#D15B7C' },
  { kind: 'rosePetal', left: '96%', duration: '12.7s', delay: '4.4s', drift: '-22px', spin: '270deg', sizeClass: 'w-3 h-4', colorPrimary: '#C0392B', colorSecondary: '#921B22' },
];

/**
 * Lightweight GPU-composited small falling flowers (dual-layer marigolds,
 * shaded rose & lotus petals, mogra jasmine florets, and golden sparkles).
 */
export const FloatingAccents: React.FC<FloatingAccentsProps> = ({
  variant = 'petals-and-gold',
  density = 'celebration',
}) => {
  const activeFlowers = density === 'celebration' ? FALLING_FLOWERS : FALLING_FLOWERS.slice(0, 12);
  const activeMotes = density === 'celebration' ? GOLD_MOTES : GOLD_MOTES.slice(0, 6);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {activeMotes.map((mote, index) => (
        <span
          key={`mote-${index}`}
          className="animate-gold-mote absolute rounded-full bg-[#F6E39C]"
          style={
            {
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              boxShadow: '0 0 8px rgba(212, 175, 55, 0.65)',
              '--mote-duration': mote.duration,
              '--mote-delay': mote.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {variant === 'petals-and-gold' &&
        activeFlowers.map((item, index) => (
          <svg
            key={`flower-${index}`}
            viewBox="0 0 24 24"
            className={`animate-petal absolute -top-8 opacity-0 ${item.sizeClass}`}
            style={
              {
                left: item.left,
                '--fall-duration': item.duration,
                '--fall-delay': item.delay,
                '--drift-x': item.drift,
                '--spin-deg': item.spin,
              } as React.CSSProperties
            }
          >
            {(item.kind === 'rosePetal' || item.kind === 'lotusPetal') && (
              <g fillOpacity="0.78">
                <path
                  d="M12 2 C18 6 19 16 12 22 C5 16 6 6 12 2 Z"
                  fill={item.colorPrimary}
                />
                <path
                  d="M12 4 C14.5 9 14.5 16 12 21 C9.5 16 9.5 9 12 4 Z"
                  fill={item.colorSecondary}
                  fillOpacity="0.45"
                />
              </g>
            )}

            {item.kind === 'marigold' && (
              <g fillOpacity="0.86">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                  <ellipse
                    key={`outer-${angle}`}
                    cx="12"
                    cy="5.5"
                    rx="2.6"
                    ry="4.5"
                    fill={item.colorSecondary}
                    transform={`rotate(${angle} 12 12)`}
                  />
                ))}
                {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => (
                  <ellipse
                    key={`inner-${angle}`}
                    cx="12"
                    cy="7"
                    rx="2.1"
                    ry="3.6"
                    fill={item.colorPrimary}
                    transform={`rotate(${angle} 12 12)`}
                  />
                ))}
                <circle cx="12" cy="12" r="2.6" fill="#9E2A0E" />
              </g>
            )}

            {item.kind === 'jasmine' && (
              <g fillOpacity="0.88">
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                  <ellipse
                    key={angle}
                    cx="12"
                    cy="6.4"
                    rx="2.2"
                    ry="4.1"
                    fill={item.colorPrimary}
                    stroke="#D4AF37"
                    strokeWidth="0.45"
                    transform={`rotate(${angle} 12 12)`}
                  />
                ))}
                <circle cx="12" cy="12" r="2.2" fill={item.colorSecondary} />
              </g>
            )}
          </svg>
        ))}
    </div>
  );
};
