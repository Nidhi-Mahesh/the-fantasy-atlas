import type React from 'react';

interface WaxSealProps {
  size?: number;
  color?: string;
  label?: string;
  style?: React.CSSProperties;
}

export function WaxSeal({
  size = 48,
  color = '#6b1f1f',
  label,
  style,
}: WaxSealProps) {
  const r = size / 2;
  // Octagonal seal shape
  const oct = () => {
    const pts: string[] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8 - Math.PI / 8;
      pts.push(`${r + r * 0.88 * Math.cos(angle)},${r + r * 0.88 * Math.sin(angle)}`);
    }
    return pts.join(' ');
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: 'block', flexShrink: 0, ...style }}
      role="img"
      aria-label={label ?? 'Wax seal'}
    >
      <defs>
        <radialGradient id="wax-grad" cx="40%" cy="35%">
          <stop offset="0%" stopColor={lighten(color, 20)} />
          <stop offset="100%" stopColor={darken(color, 10)} />
        </radialGradient>
      </defs>
      <polygon
        points={oct()}
        fill="url(#wax-grad)"
        stroke={darken(color, 20)}
        strokeWidth="1"
      />
      {/* Decorative inner ring */}
      <circle
        cx={r}
        cy={r}
        r={r * 0.55}
        fill="none"
        stroke={lighten(color, 15)}
        strokeWidth="1"
        opacity={0.5}
      />
      {/* FA monogram */}
      <text
        x={r}
        y={r + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="'Cormorant Garamond', serif"
        fontSize={size * 0.28}
        fill={lighten(color, 35)}
        fontWeight="600"
      >
        FA
      </text>
    </svg>
  );
}

function lighten(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, (n >> 16) + amount);
  const g = Math.min(255, ((n >> 8) & 0xff) + amount);
  const b = Math.min(255, (n & 0xff) + amount);
  return `rgb(${r},${g},${b})`;
}

function darken(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (n >> 16) - amount);
  const g = Math.max(0, ((n >> 8) & 0xff) - amount);
  const b = Math.max(0, (n & 0xff) - amount);
  return `rgb(${r},${g},${b})`;
}
