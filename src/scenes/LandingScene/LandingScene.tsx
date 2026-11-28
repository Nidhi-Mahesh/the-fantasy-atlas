import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrassButton } from '../../components/ui/BrassButton';
import { OrnamentalDivider } from '../../components/ui/OrnamentalDivider';
import { SoundToggle } from '../../components/ui/SoundToggle';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { resumeAudioContext } from '../../lib/audio';
import { DustParticles } from './DustParticles';
import torchImg from '../../assets/torch.png';

interface LandingSceneProps {
  onEnter: () => void;
}

const NARRATIVE_LINES = [
  'THE MAPS ARE LOST.',
  'Somewhere between forgotten histories and unfinished tales,\nentire worlds have disappeared.',
  'Their kingdoms have no names. Their paths have been erased.\nTheir stories are slowly fading.',
  'You have been summoned to the archive as its new Archivist.',
  'Recover the lost maps. Piece together their histories.\nRestore what has been forgotten.',
];

export function LandingScene({ onEnter }: LandingSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [torch, setTorch] = useState(() => ({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 720,
    y: typeof window !== 'undefined' ? window.innerHeight * 0.45 : 400,
    active: false,
  }));
  const [isOverInteractive, setIsOverInteractive] = useState(false);
  const hasInteracted = useRef(false);

  // Pointer & Torch tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      if (!prefersReducedMotion) {
        setParallax({
          x: ((e.clientX - cx) / cx) * 8,
          y: ((e.clientY - cy) / cy) * 5,
        });
      }
      setTorch({
        x: e.clientX,
        y: e.clientY,
        active: true,
      });

      const target = e.target as HTMLElement | null;
      setIsOverInteractive(!!target?.closest('button, a, [role="button"], input, textarea'));
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        setTorch({
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          active: true,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchstart', handleTouchMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
    };
  }, [prefersReducedMotion]);

  const handleEnter = useCallback(() => {
    if (hasInteracted.current) return;
    hasInteracted.current = true;
    resumeAudioContext();
    if (prefersReducedMotion) {
      onEnter();
      return;
    }
    setExiting(true);
    setTimeout(onEnter, 900);
  }, [onEnter, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          style={{
            position: 'fixed',
            inset: 0,
            overflow: 'hidden',
            background: '#100d09',
            cursor: prefersReducedMotion ? 'default' : 'none',
          }}
        >
          {/* ---- Spooky Dark Academia Grand Library Portal ---- */}
          <motion.div
            style={{
              position: 'absolute',
              inset: '-4%',
              transform: `translate(${parallax.x * 0.4}px, ${parallax.y * 0.3}px)`,
              transition: prefersReducedMotion ? 'none' : 'transform 0.8s ease-out',
            }}
            aria-hidden="true"
          >
            <SpookyGothicBackground />
          </motion.div>

          {/* Rolling Spectral Ground Mist */}
          <SpectralMist />

          {/* Candle glow pools */}
          <div
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}
            aria-hidden="true"
          >
            <CandleGlow x={14} y={54} intensity={1.1} />
            <CandleGlow x={86} y={54} intensity={1.1} />
            <CandleGlow x={50} y={78} intensity={0.45} />
            <CandleGlow x={50} y={28} intensity={0.3} />
          </div>

          {/* Deep atmospheric vignette */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(ellipse at 50% 46%, transparent 0%, transparent 25%, rgba(10, 8, 5, 0.45) 58%, rgba(8, 6, 4, 0.96) 100%)',
              pointerEvents: 'none',
              zIndex: 4,
            }}
            aria-hidden="true"
          />

          {/* Film grain */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 5,
              opacity: 0.045,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              backgroundSize: '256px 256px',
            }}
            aria-hidden="true"
          />

          {/* Dust particles */}
          <DustParticles reducedMotion={prefersReducedMotion} />

          {/* Sound toggle — top right */}
          <div style={{ position: 'absolute', top: '1.25rem', right: '1.5rem', zIndex: 20 }}>
            <SoundToggle />
          </div>

          {/* ---- Main content ---- */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              height: '100%',
              maxHeight: '100vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2.5rem 1.5rem',
              textAlign: 'center',
            }}
          >
            {/* Title lockup */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginBottom: '0.4rem' }}
            >
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(0.65rem, 1.4vw, 0.82rem)',
                  letterSpacing: '0.55em',
                  color: '#c5a059',
                  textTransform: 'uppercase',
                  marginBottom: '0.5rem',
                  textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                }}
              >
                The Archive Presents
              </div>
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(2.8rem, 8.5vw, 6.5rem)',
                  fontWeight: 300,
                  letterSpacing: '0.07em',
                  color: '#f3e6cf',
                  textTransform: 'uppercase',
                  lineHeight: 0.92,
                  textShadow: '0 0 70px rgba(212, 175, 55, 0.22), 0 2px 14px rgba(0,0,0,0.95)',
                  margin: 0,
                }}
              >
                Fantasy
                <br />
                <span style={{ color: '#d4af37', fontStyle: 'italic', fontWeight: 500 }}>
                  Atlas
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scaleX: 0.3 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: prefersReducedMotion ? 0 : 0.25, duration: 0.7 }}
              style={{ marginBottom: '1.6rem', width: 'min(100%, 460px)' }}
            >
              <OrnamentalDivider />
            </motion.div>

            {/* Narrative text block */}
            <div
              style={{
                maxWidth: '600px',
                marginBottom: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.9rem',
              }}
            >
              {NARRATIVE_LINES.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.35 + i * 0.1,
                    duration: 0.65,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    fontFamily:
                      i === 0
                        ? "'Cormorant Garamond', serif"
                        : "'EB Garamond', Georgia, serif",
                    fontSize:
                      i === 0
                        ? 'clamp(1.2rem, 2.6vw, 1.65rem)'
                        : 'clamp(0.95rem, 1.8vw, 1.12rem)',
                    fontWeight: i === 0 ? 700 : 400,
                    color: i === 0 ? '#d4af37' : '#e4d6bf',
                    letterSpacing: i === 0 ? '0.12em' : '0.02em',
                    lineHeight: 1.65,
                    whiteSpace: 'pre-line',
                    textShadow: '0 2px 12px rgba(0,0,0,0.95)',
                    margin: 0,
                  }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            {/* Enter the Archive button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.85,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <BrassButton onClick={handleEnter} size="lg">
                Enter the Archive
              </BrassButton>
              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                  color: '#9e8c6c',
                  letterSpacing: '0.05em',
                  margin: 0,
                  textShadow: '0 1px 6px rgba(0,0,0,0.85)',
                }}
              >
                The archive has been waiting.
              </p>
            </motion.div>
          </div>

          {/* Dynamic Darkness Shroud — keeps the entire screen in deep gloom, only illuminated by torchlight */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 14,
              background: `radial-gradient(
                circle 310px at ${torch.x}px ${torch.y}px,
                rgba(10, 8, 5, 0.0) 0%,
                rgba(10, 8, 5, 0.12) 28%,
                rgba(8, 6, 4, 0.6) 58%,
                rgba(6, 4, 3, 0.93) 82%,
                rgba(4, 2, 2, 0.985) 100%
              )`,
              transition: prefersReducedMotion ? 'none' : 'background 0.05s ease-out',
            }}
            aria-hidden="true"
          />

          {/* Warm Amber Torch Firelight Halo — casts dynamic flickering firelight on whatever is illuminated */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 15,
              background: `radial-gradient(
                circle 340px at ${torch.x}px ${torch.y}px,
                rgba(255, 185, 75, ${isOverInteractive ? 0.36 : 0.26}) 0%,
                rgba(255, 140, 45, 0.15) 32%,
                rgba(212, 100, 25, 0.05) 62%,
                transparent 100%
              )`,
              mixBlendMode: 'screen',
              animation: prefersReducedMotion ? 'none' : 'fa-torch-glow 3s ease-in-out infinite',
            }}
            aria-hidden="true"
          />

          {/* Ancient Torch Cursor Element */}
          <AncientTorch
            x={torch.x}
            y={torch.y}
            active={torch.active}
            isHovering={isOverInteractive}
            reducedMotion={prefersReducedMotion}
          />

          {/* Keyframe styles for torch flame and flicker */}
          <style>{`
            @keyframes fa-torch-flame {
              0%, 100% {
                transform: scale(1) rotate(0deg);
              }
              25% {
                transform: scale(1.06, 0.94) rotate(-2deg);
              }
              50% {
                transform: scale(0.95, 1.05) rotate(2deg);
              }
              75% {
                transform: scale(1.03, 0.97) rotate(-1deg);
              }
            }
            @keyframes fa-torch-glow {
              0%, 100% {
                opacity: 0.95;
                transform: scale(1);
              }
              30% {
                opacity: 0.82;
                transform: scale(0.97);
              }
              60% {
                opacity: 1;
                transform: scale(1.03);
              }
              85% {
                opacity: 0.88;
                transform: scale(0.98);
              }
            }
            @keyframes fa-torch-spark {
              0% {
                transform: translate(0, 0) scale(1);
                opacity: 0.9;
              }
              100% {
                transform: translate(-14px, -30px) scale(0.2);
                opacity: 0;
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---- Sub-components ---- */

function SpookyGothicBackground() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
      aria-hidden="true"
    >
      <defs>
        {/* Deep Gothic Crypt & Vault Gradients */}
        <linearGradient id="spooky-stone-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080604" />
          <stop offset="35%" stopColor="#120d09" />
          <stop offset="70%" stopColor="#18110b" />
          <stop offset="100%" stopColor="#090604" />
        </linearGradient>

        <linearGradient id="spooky-arch-recess" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#040507" />
          <stop offset="45%" stopColor="#0a0c13" />
          <stop offset="75%" stopColor="#100e12" />
          <stop offset="100%" stopColor="#080605" />
        </linearGradient>

        <linearGradient id="spooky-pillar-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#281a10" />
          <stop offset="30%" stopColor="#1e130b" />
          <stop offset="70%" stopColor="#150d07" />
          <stop offset="100%" stopColor="#0c0704" />
        </linearGradient>

        <linearGradient id="spooky-light-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255, 195, 110, 0.17)" />
          <stop offset="40%" stopColor="rgba(255, 150, 45, 0.06)" />
          <stop offset="100%" stopColor="rgba(255, 120, 20, 0.0)" />
        </linearGradient>

        <linearGradient id="spooky-light-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255, 195, 110, 0.17)" />
          <stop offset="40%" stopColor="rgba(255, 150, 45, 0.06)" />
          <stop offset="100%" stopColor="rgba(255, 120, 20, 0.0)" />
        </linearGradient>

        <radialGradient id="spooky-candle-flare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255, 235, 180, 0.95)" />
          <stop offset="25%" stopColor="rgba(255, 175, 75, 0.5)" />
          <stop offset="60%" stopColor="rgba(212, 120, 25, 0.15)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>

        <radialGradient id="spooky-moon-glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="rgba(145, 175, 215, 0.1)" />
          <stop offset="50%" stopColor="rgba(110, 140, 185, 0.03)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>

        <filter id="spooky-glow-soft">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* 1. Chamber Stone Base */}
      <rect width="1440" height="900" fill="url(#spooky-stone-grad)" />

      {/* 2. Grand Central Gothic Portal Arch */}
      <g opacity="0.7">
        <path
          d="M 430 900 L 430 390 Q 430 110, 720 65 Q 1010 110, 1010 390 L 1010 900 Z"
          fill="url(#spooky-arch-recess)"
        />
        {/* Outer stone arch molding */}
        <path
          d="M 445 900 L 445 395 Q 445 125, 720 82 Q 995 125, 995 395 L 995 900"
          fill="none"
          stroke="#271a10"
          strokeWidth="10"
        />
        <path
          d="M 460 900 L 460 405 Q 460 145, 720 105 Q 980 145, 980 405 L 980 900"
          fill="none"
          stroke="rgba(212, 175, 55, 0.18)"
          strokeWidth="2"
        />

        {/* Deep Gothic Tracery & Midnight Rose Window */}
        <circle cx="720" cy="225" r="90" fill="none" stroke="#22160d" strokeWidth="3" />
        <path d="M 720 135 L 720 315 M 630 225 L 810 225" stroke="#22160d" strokeWidth="2.5" />
        <circle cx="720" cy="225" r="48" fill="none" stroke="#22160d" strokeWidth="2" />
        <circle cx="720" cy="225" r="75" fill="url(#spooky-moon-glow)" />

        {/* Ribbed Groin Vault ceiling lines */}
        <path d="M 430 200 Q 720 40, 1010 200" fill="none" stroke="#1c120a" strokeWidth="6" />
        <path d="M 430 300 Q 720 120, 1010 300" fill="none" stroke="#1c120a" strokeWidth="5" />
        <path d="M 720 65 L 720 380" fill="none" stroke="#20150d" strokeWidth="4" />
      </g>

      {/* 3. Left Wall: Gothic Stone Pillars & Wainscoting */}
      <g id="spooky-left-wall">
        <rect x="0" y="0" width="430" height="810" fill="url(#spooky-pillar-wood)" />
        {/* Recessed beveled stone panels */}
        <rect x="35" y="80" width="220" height="390" fill="#0d0906" stroke="#2f2014" strokeWidth="3" rx="2" />
        <rect x="42" y="87" width="206" height="376" fill="none" stroke="rgba(212, 175, 55, 0.22)" strokeWidth="1" />
        <rect x="35" y="500" width="220" height="300" fill="#0d0906" stroke="#2f2014" strokeWidth="3" rx="2" />

        {/* Fluted Stone Pillar with carved capital */}
        <g transform="translate(280, 68)">
          <rect x="0" y="0" width="80" height="18" fill="#352315" />
          <rect x="-4" y="0" width="88" height="5" fill="#8a6d20" />
          <rect x="6" y="18" width="68" height="724" fill="#1b1109" />
          {[14, 25, 36, 47, 58].map((fx) => (
            <line key={fx} x1={fx} y1="24" x2={fx} y2="736" stroke="#0e0804" strokeWidth="3" />
          ))}
          <rect x="-2" y="736" width="84" height="16" fill="#352315" />

          {/* Faint Glowing Arcane Runes carved into left stone pillar */}
          <g opacity="0.32" style={{ animation: 'fa-glow-pulse 4s infinite ease-in-out' }}>
            <text x="40" y="180" textAnchor="middle" fill="#d4af37" fontFamily="'EB Garamond', serif" fontSize="16px">ᛟ</text>
            <text x="40" y="240" textAnchor="middle" fill="#d4af37" fontFamily="'EB Garamond', serif" fontSize="16px">ᚱ</text>
            <text x="40" y="300" textAnchor="middle" fill="#d4af37" fontFamily="'EB Garamond', serif" fontSize="16px">ᚲ</text>
            <text x="40" y="360" textAnchor="middle" fill="#d4af37" fontFamily="'EB Garamond', serif" fontSize="16px">ᚨ</text>
          </g>
        </g>
      </g>

      {/* 4. Right Wall: Gothic Stone Pillars & Perched Raven */}
      <g id="spooky-right-wall">
        <rect x="1010" y="0" width="430" height="810" fill="url(#spooky-pillar-wood)" />
        {/* Recessed beveled stone panels */}
        <rect x="1185" y="80" width="220" height="390" fill="#0d0906" stroke="#2f2014" strokeWidth="3" rx="2" />
        <rect x="1192" y="87" width="206" height="376" fill="none" stroke="rgba(212, 175, 55, 0.22)" strokeWidth="1" />
        <rect x="1185" y="500" width="220" height="300" fill="#0d0906" stroke="#2f2014" strokeWidth="3" rx="2" />

        {/* Fluted Stone Pillar */}
        <g transform="translate(1080, 68)">
          <rect x="0" y="0" width="80" height="18" fill="#352315" />
          <rect x="-4" y="0" width="88" height="5" fill="#8a6d20" />
          <rect x="6" y="18" width="68" height="724" fill="#1b1109" />
          {[14, 25, 36, 47, 58].map((fx) => (
            <line key={fx} x1={fx} y1="24" x2={fx} y2="736" stroke="#0e0804" strokeWidth="3" />
          ))}
          <rect x="-2" y="736" width="84" height="16" fill="#352315" />

          {/* Faint Glowing Arcane Runes carved into right stone pillar */}
          <g opacity="0.32" style={{ animation: 'fa-glow-pulse 4s infinite ease-in-out', animationDelay: '2s' }}>
            <text x="40" y="180" textAnchor="middle" fill="#d4af37" fontFamily="'EB Garamond', serif" fontSize="16px">ᚦ</text>
            <text x="40" y="240" textAnchor="middle" fill="#d4af37" fontFamily="'EB Garamond', serif" fontSize="16px">ᛗ</text>
            <text x="40" y="300" textAnchor="middle" fill="#d4af37" fontFamily="'EB Garamond', serif" fontSize="16px">ᛚ</text>
            <text x="40" y="360" textAnchor="middle" fill="#d4af37" fontFamily="'EB Garamond', serif" fontSize="16px">ᛋ</text>
          </g>
        </g>

        {/* Perched Raven Silhouette on right arch molding */}
        <g transform="translate(1075, 235) scale(0.65)" opacity="0.88">
          {/* Raven body, head, beak, tail, perched talons */}
          <ellipse cx="20" cy="25" rx="14" ry="22" fill="#080709" transform="rotate(-20 20 25)" />
          <circle cx="27" cy="6" r="9" fill="#080709" />
          {/* Beak */}
          <polygon points="32,4 46,10 32,12" fill="#0e0c10" />
          {/* Tail feathers */}
          <polygon points="12,42 6,75 16,70 18,45" fill="#080709" />
          {/* Perched talons gripping stone */}
          <path d="M 18 45 L 14 55 M 22 45 L 20 55 M 26 44 L 27 54" stroke="#251a14" strokeWidth="2.5" />
          {/* Subtle glint of eye */}
          <circle cx="29" cy="6" r="1.2" fill="#d4af37" opacity="0.75" />
        </g>
      </g>

      {/* 5. Intricate Gothic Spooky Cobwebs in Corners */}
      {/* Top Left Corner Web */}
      <g opacity="0.28" stroke="rgba(235, 235, 245, 0.85)" fill="none" strokeWidth="0.8">
        {/* Radial anchor lines */}
        <line x1="0" y1="0" x2="260" y2="40" />
        <line x1="0" y1="0" x2="230" y2="110" />
        <line x1="0" y1="0" x2="180" y2="180" />
        <line x1="0" y1="0" x2="110" y2="230" />
        <line x1="0" y1="0" x2="40" y2="260" />
        {/* Concentric sagging web spirals */}
        <path d="M 45 7 Q 40 20 32 32 Q 20 40 7 45" />
        <path d="M 90 14 Q 80 40 64 64 Q 40 80 14 90" />
        <path d="M 140 22 Q 124 60 98 98 Q 60 124 22 140" />
        <path d="M 195 30 Q 172 84 136 136 Q 84 172 30 195" />
        <path d="M 250 38 Q 220 108 174 174 Q 108 220 38 250" />
      </g>

      {/* Top Right Corner Web */}
      <g opacity="0.28" stroke="rgba(235, 235, 245, 0.85)" fill="none" strokeWidth="0.8" transform="translate(1440, 0) scale(-1, 1)">
        {/* Radial anchor lines */}
        <line x1="0" y1="0" x2="260" y2="40" />
        <line x1="0" y1="0" x2="230" y2="110" />
        <line x1="0" y1="0" x2="180" y2="180" />
        <line x1="0" y1="0" x2="110" y2="230" />
        <line x1="0" y1="0" x2="40" y2="260" />
        {/* Concentric web spirals */}
        <path d="M 45 7 Q 40 20 32 32 Q 20 40 7 45" />
        <path d="M 90 14 Q 80 40 64 64 Q 40 80 14 90" />
        <path d="M 140 22 Q 124 60 98 98 Q 60 124 22 140" />
        <path d="M 195 30 Q 172 84 136 136 Q 84 172 30 195" />
        <path d="M 250 38 Q 220 108 174 174 Q 108 220 38 250" />
      </g>

      {/* Crevice Web on Left Arch Spandrel */}
      <g opacity="0.22" stroke="rgba(235, 235, 245, 0.75)" fill="none" strokeWidth="0.6">
        <line x1="430" y1="280" x2="490" y2="210" />
        <line x1="430" y1="280" x2="520" y2="240" />
        <line x1="430" y1="280" x2="500" y2="300" />
        <path d="M 460 245 Q 475 260 465 290" />
        <path d="M 480 220 Q 505 250 490 295" />
      </g>

      {/* 6. Classical Ceiling Cornice & Floor */}
      <g id="cornice-and-floor">
        {/* Cornice */}
        <rect x="0" y="0" width="1440" height="68" fill="#24170e" />
        <rect x="0" y="14" width="1440" height="4" fill="#8a6d20" opacity="0.5" />
        {Array.from({ length: 48 }).map((_, i) => (
          <rect key={i} x={i * 30 + 5} y="22" width="16" height="14" fill="#140c06" rx="1" />
        ))}
        <rect x="0" y="64" width="1440" height="4" fill="#120a05" />

        {/* Floor */}
        <rect x="0" y="805" width="1440" height="95" fill="#0b0805" />
        <rect x="0" y="803" width="1440" height="3" fill="#24180e" />
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={i} x1={i * 110} y1="805" x2={i * 110} y2="900" stroke="#050302" strokeWidth="2" />
        ))}
      </g>

      {/* 7. Twin Gothic Wrought-Iron Sconces with Flickering Witching Flame */}
      {/* Left Sconce */}
      <g id="spooky-left-sconce" transform="translate(195, 480)">
        <polygon points="0,0 260,420 -80,420" fill="url(#spooky-light-left)" />
        {/* Wrought iron mount */}
        <circle cx="0" cy="18" r="14" fill="#18120b" stroke="#352414" strokeWidth="2" />
        <path d="M 0 18 Q -24 10, -28 -12 Q -28 -30, -16 -36" fill="none" stroke="#251a10" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 0 18 Q 24 10, 28 -12 Q 28 -30, 16 -36" fill="none" stroke="#251a10" strokeWidth="4.5" strokeLinecap="round" />
        {/* Left candle */}
        <rect x="-19" y="-68" width="6" height="32" fill="#ebe0cc" rx="1" />
        <path d="M -16 -74 C -21 -81, -19 -90, -16 -96 C -13 -90, -11 -81, -16 -74 Z" fill="#ffd166" />
        <circle cx="-16" cy="-84" r="28" fill="url(#spooky-candle-flare)" filter="url(#spooky-glow-soft)" />
        {/* Right candle */}
        <rect x="13" y="-68" width="6" height="32" fill="#ebe0cc" rx="1" />
        <path d="M 16 -74 C 11 -81, 13 -90, 16 -96 C 19 -90, 21 -81, 16 -74 Z" fill="#ffd166" />
        <circle cx="16" cy="-84" r="28" fill="url(#spooky-candle-flare)" filter="url(#spooky-glow-soft)" />
      </g>

      {/* Right Sconce */}
      <g id="spooky-right-sconce" transform="translate(1245, 480)">
        <polygon points="0,0 80,420 -260,420" fill="url(#spooky-light-right)" />
        {/* Wrought iron mount */}
        <circle cx="0" cy="18" r="14" fill="#18120b" stroke="#352414" strokeWidth="2" />
        <path d="M 0 18 Q -24 10, -28 -12 Q -28 -30, -16 -36" fill="none" stroke="#251a10" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 0 18 Q 24 10, 28 -12 Q 28 -30, 16 -36" fill="none" stroke="#251a10" strokeWidth="4.5" strokeLinecap="round" />
        {/* Left candle */}
        <rect x="-19" y="-68" width="6" height="32" fill="#ebe0cc" rx="1" />
        <path d="M -16 -74 C -21 -81, -19 -90, -16 -96 C -13 -90, -11 -81, -16 -74 Z" fill="#ffd166" />
        <circle cx="-16" cy="-84" r="28" fill="url(#spooky-candle-flare)" filter="url(#spooky-glow-soft)" />
        {/* Right candle */}
        <rect x="13" y="-68" width="6" height="32" fill="#ebe0cc" rx="1" />
        <path d="M 16 -74 C 11 -81, 13 -90, 16 -96 C 19 -90, 21 -81, 16 -74 Z" fill="#ffd166" />
        <circle cx="16" cy="-84" r="28" fill="url(#spooky-candle-flare)" filter="url(#spooky-glow-soft)" />
      </g>
    </svg>
  );
}

function SpectralMist() {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '240px',
        pointerEvents: 'none',
        zIndex: 3,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      {/* Primary Low Rolling Fog */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '-15%',
          right: '-15%',
          height: '180px',
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(200, 215, 230, 0.08) 0%, rgba(180, 195, 210, 0.04) 45%, transparent 75%)',
          filter: 'blur(16px)',
          animation: 'fa-glow-pulse 6s ease-in-out infinite',
        }}
      />
      {/* Secondary Ethereal Mist Wisp */}
      <div
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '-20%',
          right: '-10%',
          height: '120px',
          background:
            'radial-gradient(ellipse at 35% 100%, rgba(212, 175, 55, 0.05) 0%, rgba(160, 185, 215, 0.03) 50%, transparent 80%)',
          filter: 'blur(22px)',
          animation: 'fa-glow-pulse 8.5s ease-in-out infinite',
          animationDelay: '3s',
        }}
      />
    </div>
  );
}

interface CandleGlowProps {
  x: number;
  y: number;
  intensity?: number;
}

function CandleGlow({ x, y, intensity = 1 }: CandleGlowProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        width: '480px',
        height: '480px',
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(255, 185, 90, ${0.1 * intensity}) 0%, rgba(255, 150, 50, ${0.05 * intensity}) 35%, transparent 70%)`,
        pointerEvents: 'none',
        animation: 'fa-candle-flicker 4.5s ease-in-out infinite',
        animationDelay: `${(x * 0.11).toFixed(1)}s`,
      }}
    />
  );
}

interface AncientTorchProps {
  x: number;
  y: number;
  active: boolean;
  isHovering: boolean;
  reducedMotion: boolean;
}

function AncientTorch({ x, y, active, isHovering, reducedMotion }: AncientTorchProps) {
  // If reduced motion or on server, do not render custom torch cursor
  if (reducedMotion) return null;

  return (
    <div
      style={{
        position: 'fixed',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 25,
        opacity: active ? 1 : 0.88,
        transition: 'opacity 0.4s ease',
      }}
      aria-hidden="true"
    >
      {/* Torch Image with tip aligned exactly to cursor point */}
      <div
        style={{
          position: 'absolute',
          left: '-19px',
          top: '-4px',
          transformOrigin: '19px 4px',
          transform: isHovering ? 'scale(1.15) rotate(-10deg)' : 'rotate(-18deg)',
          transition: 'transform 0.18s ease-out',
          filter: isHovering
            ? 'drop-shadow(0 0 16px rgba(255, 180, 50, 0.95)) drop-shadow(0 0 40px rgba(255, 110, 25, 0.65))'
            : 'drop-shadow(0 0 12px rgba(255, 150, 40, 0.85)) drop-shadow(0 0 28px rgba(255, 95, 15, 0.4))',
        }}
      >
        <img
          src={torchImg}
          alt=""
          width="28"
          height="115"
          style={{
            display: 'block',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
          draggable={false}
        />
      </div>

      {/* Floating Fiery Spark Embers rising from the flame */}
      <svg
        width="44"
        height="50"
        viewBox="0 0 44 50"
        style={{
          position: 'absolute',
          left: '-22px',
          top: '-36px',
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        <circle
          cx="22"
          cy="32"
          r="1.4"
          fill="#ffd166"
          style={{ animation: 'fa-torch-spark 1.6s infinite ease-out' }}
        />
        <circle
          cx="30"
          cy="28"
          r="1.6"
          fill="#ff7a18"
          style={{ animation: 'fa-torch-spark 2.1s infinite ease-out 0.5s' }}
        />
        <circle
          cx="14"
          cy="22"
          r="1.2"
          fill="#fff4d0"
          style={{ animation: 'fa-torch-spark 1.4s infinite ease-out 1.0s' }}
        />
      </svg>
    </div>
  );
}


