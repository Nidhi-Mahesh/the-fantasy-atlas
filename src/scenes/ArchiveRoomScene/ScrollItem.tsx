import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { MapProgress } from '../../state/gameStore';

interface ScrollItemProps {
  mapId: string;
  displayId: string;
  progress: MapProgress;
  onSelect: (mapId: string) => void;
  index: number;
}

const SCROLL_THEMES = [
  {
    name: 'Westeros',
    ribbon: '#7a1818',
    ribbonStitch: '#d4af37',
    seal: '#8b1c1c',
    sealBorder: '#a82c2c',
    dowelWood: '#3d2514',
    dowelBrass: '#c9a84c',
  },
  {
    name: 'Middle-earth',
    ribbon: '#1e3d23',
    ribbonStitch: '#a3c293',
    seal: '#264a2b',
    sealBorder: '#38633e',
    dowelWood: '#2c1e14',
    dowelBrass: '#d4af37',
  },
  {
    name: 'Panem',
    ribbon: '#5c3d18',
    ribbonStitch: '#e8b87d',
    seal: '#734d1e',
    sealBorder: '#8a5c24',
    dowelWood: '#332014',
    dowelBrass: '#c9a84c',
  },
  {
    name: 'The Continent',
    ribbon: '#3b2518',
    ribbonStitch: '#d9a05b',
    seal: '#4d3020',
    sealBorder: '#66402b',
    dowelWood: '#24170e',
    dowelBrass: '#b8962e',
  },
  {
    name: 'Hogwarts',
    ribbon: '#4a1525',
    ribbonStitch: '#f0c058',
    seal: '#631d32',
    sealBorder: '#7d243f',
    dowelWood: '#30181c',
    dowelBrass: '#d4af37',
  },
  {
    name: 'Lands Between',
    ribbon: '#5e4812',
    ribbonStitch: '#ffe082',
    seal: '#785b17',
    sealBorder: '#96721d',
    dowelWood: '#2a200e',
    dowelBrass: '#f3e5ab',
  },
];

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export function ScrollItem({ mapId, displayId, progress, onSelect, index }: ScrollItemProps) {
  const [hovered, setHovered] = useState(false);
  const theme = SCROLL_THEMES[index % SCROLL_THEMES.length];
  const roman = ROMAN_NUMERALS[index] || 'I';

  const isRestored = progress?.state === 'restored';
  const isOpened = progress?.state === 'opened';
  const discoveredCount = progress?.discoveredLocations?.length ?? 0;

  const handleClick = () => {
    onSelect(mapId);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      aria-label={`Open ${displayId} — Codex ${roman}`}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'pointer',
        userSelect: 'none',
        padding: '0.5rem 0.75rem',
        width: 'clamp(210px, 26vw, 260px)',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      {/* Ambient Candlelight Halo behind the Scroll */}
      <AnimatePresence>
        <motion.div
          animate={{
            opacity: hovered ? (isRestored ? 0.95 : 0.7) : isRestored ? 0.5 : 0.2,
            scale: hovered ? 1.15 : 1,
          }}
          transition={{ duration: 0.35 }}
          style={{
            position: 'absolute',
            top: '8%',
            left: '5%',
            right: '5%',
            height: '75px',
            borderRadius: '50%',
            background: isRestored
              ? 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.38) 0%, rgba(184, 150, 46, 0.12) 50%, transparent 75%)'
              : 'radial-gradient(ellipse at center, rgba(255, 190, 95, 0.25) 0%, rgba(212, 175, 55, 0.08) 50%, transparent 75%)',
            pointerEvents: 'none',
            zIndex: 0,
            filter: 'blur(8px)',
          }}
        />
      </AnimatePresence>

      {/* 3D Physical Scroll Mesh */}
      <motion.div
        animate={{
          y: hovered ? -8 : 0,
          rotate: hovered ? (index % 2 === 0 ? 0.8 : -0.8) : 0,
          filter: hovered
            ? 'drop-shadow(0 18px 24px rgba(0,0,0,0.75)) drop-shadow(0 0 20px rgba(212,175,55,0.3))'
            : 'drop-shadow(0 10px 16px rgba(0,0,0,0.65))',
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'relative', zIndex: 1, width: '100%' }}
      >
        <AntiqueScrollSVG
          theme={theme}
          roman={roman}
          isRestored={isRestored}
          hovered={hovered}
          index={index}
        />
      </motion.div>

      {/* Brass Label Plaque on Table */}
      <div
        style={{
          marginTop: '0.65rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          width: '100%',
        }}
      >
        {/* Ornate Plaque Plate */}
        <div
          style={{
            position: 'relative',
            background: 'linear-gradient(180deg, #2a1f14, #19120a)',
            border: isRestored ? '1px solid #d4af37' : '1px solid rgba(184, 150, 46, 0.45)',
            borderRadius: '3px',
            padding: '0.35rem 1rem 0.25rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'border-color 0.3s, box-shadow 0.3s',
          }}
        >
          {/* Left rivet */}
          <span style={{ width: 3, height: 3, borderRadius: '50%', background: '#8a6d20' }} />

          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: isRestored ? '#ffe399' : hovered ? '#fff' : '#e8d5b7',
              lineHeight: 1,
            }}
          >
            Codex {roman}
          </span>

          {/* Right rivet */}
          <span style={{ width: 3, height: 3, borderRadius: '50%', background: '#8a6d20' }} />
        </div>

        {/* Status prompt */}
        <div
          style={{
            marginTop: '0.35rem',
            fontFamily: "'EB Garamond', serif",
            fontSize: '0.74rem',
            fontStyle: 'italic',
            color: isRestored ? '#d4af37' : isOpened ? '#c9b896' : '#8a7654',
            letterSpacing: '0.02em',
            lineHeight: 1.25,
            transition: 'color 0.3s',
          }}
        >
          {isRestored
            ? '✦ World Restored'
            : isOpened
            ? `${discoveredCount} sites chronicled`
            : 'Available for study'}
        </div>
      </div>
    </motion.div>
  );
}

interface AntiqueScrollSVGProps {
  theme: (typeof SCROLL_THEMES)[0];
  roman: string;
  isRestored: boolean;
  hovered: boolean;
  index: number;
}

function AntiqueScrollSVG({ theme, roman, isRestored, hovered, index }: AntiqueScrollSVGProps) {
  const uid = `antique-scroll-${index}`;

  return (
    <svg
      viewBox="0 0 240 100"
      fill="none"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        {/* Parchment Cylinder 3D Lighting Gradient */}
        <linearGradient id={`${uid}-parchment-grad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#876839" />
          <stop offset="12%" stopColor="#cfb37e" />
          <stop offset="35%" stopColor="#edd8ab" />
          <stop offset="60%" stopColor="#f7ebcd" />
          <stop offset="85%" stopColor="#d2b784" />
          <stop offset="100%" stopColor="#7a5b28" />
        </linearGradient>

        {/* Curled paper seam shadow */}
        <linearGradient id={`${uid}-curl-shadow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(40, 25, 10, 0.65)" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>

        {/* Polished Brass Finial Gradient */}
        <linearGradient id={`${uid}-brass-finial`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#75561a" />
          <stop offset="25%" stopColor="#d4af37" />
          <stop offset="50%" stopColor="#fff2be" />
          <stop offset="75%" stopColor="#b8932c" />
          <stop offset="100%" stopColor="#543c0f" />
        </linearGradient>

        {/* Carved Dark Wood Dowel Gradient */}
        <linearGradient id={`${uid}-wood-dowel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0f07" />
          <stop offset="40%" stopColor={theme.dowelWood} />
          <stop offset="70%" stopColor="#452a16" />
          <stop offset="100%" stopColor="#120a05" />
        </linearGradient>

        {/* Velvet Ribbon 3D Cylinder Gradient */}
        <linearGradient id={`${uid}-ribbon-grad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#120707" />
          <stop offset="25%" stopColor={theme.ribbon} />
          <stop offset="55%" stopColor={lighten(theme.ribbon, 28)} />
          <stop offset="85%" stopColor={theme.ribbon} />
          <stop offset="100%" stopColor="#100505" />
        </linearGradient>

        {/* 3D Wax Seal Radial Gradient */}
        <radialGradient id={`${uid}-seal-grad`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor={isRestored ? '#fff1cc' : lighten(theme.seal, 32)} />
          <stop offset="45%" stopColor={isRestored ? '#d4af37' : theme.seal} />
          <stop offset="85%" stopColor={isRestored ? '#8a6d20' : darken(theme.seal, 24)} />
          <stop offset="100%" stopColor="#1a0a0a" />
        </radialGradient>

        {/* Gold Leaf Trim Filter */}
        <filter id={`${uid}-soft-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={hovered ? 3.5 : 1.5} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Contact Shadow onto Mahogany Desk */}
      <ellipse cx="120" cy="85" rx="88" ry="8" fill="rgba(0, 0, 0, 0.65)" filter="blur(5px)" />
      <ellipse cx="120" cy="84" rx="72" ry="4.5" fill="rgba(0, 0, 0, 0.75)" filter="blur(2px)" />

      {/* =========================================
          LEFT SPINDLE FINIAL (Turned wood + brass)
          ========================================= */}
      {/* Left Wood Dowel Core */}
      <rect x="22" y="44" width="16" height="12" rx="2" fill={`url(#${uid}-wood-dowel)`} />
      <line x1="26" y1="44" x2="26" y2="56" stroke="#d4af37" strokeWidth="0.8" opacity="0.6" />
      <line x1="32" y1="44" x2="32" y2="56" stroke="#d4af37" strokeWidth="0.8" opacity="0.6" />

      {/* Left Lathed Brass Collar */}
      <rect x="15" y="41" width="8" height="18" rx="2" fill={`url(#${uid}-brass-finial)`} />
      <ellipse cx="15" cy="50" rx="2" ry="9" fill="#e8c860" />

      {/* Left Ornamental Brass Knob / Finial Tip */}
      <circle cx="10" cy="50" r="7.5" fill={`url(#${uid}-brass-finial)`} />
      <circle cx="9" cy="48" r="2.5" fill="#fff" opacity="0.55" filter="blur(0.8px)" />
      <circle cx="4" cy="50" r="2" fill="#b8932c" />

      {/* =========================================
          RIGHT SPINDLE FINIAL (Turned wood + brass)
          ========================================= */}
      {/* Right Wood Dowel Core */}
      <rect x="202" y="44" width="16" height="12" rx="2" fill={`url(#${uid}-wood-dowel)`} />
      <line x1="208" y1="44" x2="208" y2="56" stroke="#d4af37" strokeWidth="0.8" opacity="0.6" />
      <line x1="214" y1="44" x2="214" y2="56" stroke="#d4af37" strokeWidth="0.8" opacity="0.6" />

      {/* Right Lathed Brass Collar */}
      <rect x="217" y="41" width="8" height="18" rx="2" fill={`url(#${uid}-brass-finial)`} />
      <ellipse cx="225" cy="50" rx="2" ry="9" fill="#75561a" />

      {/* Right Ornamental Brass Knob / Finial Tip */}
      <circle cx="230" cy="50" r="7.5" fill={`url(#${uid}-brass-finial)`} />
      <circle cx="229" cy="48" r="2.5" fill="#fff" opacity="0.55" filter="blur(0.8px)" />
      <circle cx="236" cy="50" r="2" fill="#b8932c" />

      {/* =========================================
          MAIN ROLLED PARCHMENT CYLINDER
          ========================================= */}
      {/* Scroll Left Curved End Lip */}
      <ellipse cx="36" cy="50" rx="6" ry="24" fill="#6d5022" />
      <ellipse cx="37" cy="50" rx="4.5" ry="23" fill="#b09255" />

      {/* Scroll Main Body Cylinder */}
      <rect
        x="36"
        y="26"
        width="168"
        height="48"
        rx="2"
        fill={`url(#${uid}-parchment-grad)`}
        filter={hovered ? `url(#${uid}-soft-glow)` : undefined}
      />

      {/* Scroll Right Curved End Cap */}
      <ellipse cx="204" cy="50" rx="6" ry="24" fill={`url(#${uid}-parchment-grad)`} />
      <ellipse cx="204" cy="50" rx="6" ry="24" fill="none" stroke="#7a5b28" strokeWidth="0.8" />

      {/* Layered Deckled Edge Flap (Real rolled parchment seam) */}
      <path
        d="M 40 40 Q 75 39 120 40 T 200 39 L 202 44 Q 155 45 115 44 T 38 45 Z"
        fill="#faecd2"
        opacity="0.85"
      />
      {/* Seam Drop Shadow onto lower parchment layer */}
      <path
        d="M 38 45 Q 115 46 202 45 L 202 48 Q 115 49 38 48 Z"
        fill={`url(#${uid}-curl-shadow)`}
      />

      {/* Fine Golden Leaf Border Filigree on left and right borders */}
      <line x1="44" y1="26" x2="44" y2="74" stroke="#b8962e" strokeWidth="1" opacity="0.65" strokeDasharray="3 2" />
      <line x1="196" y1="26" x2="196" y2="74" stroke="#b8962e" strokeWidth="1" opacity="0.65" strokeDasharray="3 2" />

      {/* Faint Calligraphic Script Markings on parchment */}
      <path
        d="M 50 34 Q 65 33 80 34 M 52 56 Q 70 57 85 56 M 155 34 Q 170 33 188 34 M 152 56 Q 172 57 190 56"
        stroke="#5a3d1b"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Moving Candlelight Glint Reflection */}
      <motion.rect
        x="36"
        y="26"
        width="168"
        height="12"
        fill="linear-gradient(180deg, rgba(255,255,255,0.45), transparent)"
        opacity={hovered ? 0.75 : 0.35}
        transition={{ duration: 0.3 }}
      />

      {/* =========================================
          VELVET RIBBON BAND & WAX SEAL
          ========================================= */}
      {/* Velvet Ribbon Vertical Band */}
      <rect
        x="110"
        y="25"
        width="20"
        height="50"
        rx="2"
        fill={`url(#${uid}-ribbon-grad)`}
      />
      {/* Ribbon Gold Threaded Edges */}
      <line x1="112" y1="25" x2="112" y2="75" stroke={theme.ribbonStitch} strokeWidth="0.8" strokeDasharray="2 1.5" />
      <line x1="128" y1="25" x2="128" y2="75" stroke={theme.ribbonStitch} strokeWidth="0.8" strokeDasharray="2 1.5" />

      {/* Unlocked / Untied Ribbon Tails (when restored) */}
      {isRestored && (
        <g>
          {/* Left Ribbon Tail */}
          <path
            d="M 112 55 Q 98 68 85 78 L 92 84 Q 106 72 118 58 Z"
            fill={theme.ribbon}
            opacity="0.9"
          />
          {/* Right Ribbon Tail */}
          <path
            d="M 128 55 Q 142 68 155 78 L 148 84 Q 134 72 122 58 Z"
            fill={theme.ribbon}
            opacity="0.9"
          />
        </g>
      )}

      {/* =========================================
          3D EMBOSSED HERALDIC WAX SEAL
          ========================================= */}
      {/* Wax Droplets / Organic Scalloped Edge */}
      <circle cx="120" cy="50" r="14.5" fill={isRestored ? '#b8962e' : darken(theme.seal, 15)} />
      <circle cx="109" cy="46" r="3.5" fill={isRestored ? '#b8962e' : darken(theme.seal, 15)} />
      <circle cx="131" cy="48" r="3.2" fill={isRestored ? '#b8962e' : darken(theme.seal, 15)} />
      <circle cx="118" cy="62" r="3" fill={isRestored ? '#b8962e' : darken(theme.seal, 15)} />

      {/* Core Seal Disc */}
      <circle
        cx="120"
        cy="50"
        r="13"
        fill={`url(#${uid}-seal-grad)`}
        stroke={isRestored ? '#f3e5ab' : theme.sealBorder}
        strokeWidth="1.2"
      />

      {/* Inner Bevel Ring */}
      <circle
        cx="120"
        cy="50"
        r="10"
        fill="none"
        stroke={isRestored ? '#8a6d20' : 'rgba(255, 235, 180, 0.4)'}
        strokeWidth="0.8"
      />

      {/* Stamped Emblem / Roman Numeral */}
      {isRestored ? (
        <text
          x="120"
          y="54"
          textAnchor="middle"
          fontSize="11"
          fill="#3d2b1a"
          fontFamily="'Cormorant Garamond', serif"
          fontWeight="bold"
        >
          ✦
        </text>
      ) : (
        <text
          x="120"
          y="54"
          textAnchor="middle"
          fontSize="9"
          fill="#ffe4b0"
          fontFamily="'Cormorant Garamond', serif"
          fontWeight="bold"
          letterSpacing="0.5"
          style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}
        >
          {roman}
        </text>
      )}

      {/* Specular Highlight on Wax */}
      <ellipse cx="116" cy="45" rx="3.5" ry="2" fill="#fff" opacity="0.45" filter="blur(0.7px)" />
    </svg>
  );
}

function lighten(hex: string, amount: number): string {
  if (!hex.startsWith('#')) return hex;
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, (n >> 16) + amount);
  const g = Math.min(255, ((n >> 8) & 0xff) + amount);
  const b = Math.min(255, (n & 0xff) + amount);
  return `rgb(${r},${g},${b})`;
}

function darken(hex: string, amount: number): string {
  if (!hex.startsWith('#')) return hex;
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (n >> 16) - amount);
  const g = Math.max(0, ((n >> 8) & 0xff) - amount);
  const b = Math.max(0, (n & 0xff) - amount);
  return `rgb(${r},${g},${b})`;
}
