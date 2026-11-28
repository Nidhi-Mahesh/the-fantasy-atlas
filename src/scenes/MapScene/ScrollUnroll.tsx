import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { MapDef } from '../../data/schema';
import { playScrollOpen, playSealBreak } from '../../lib/audio';

interface ScrollUnrollProps {
  mapDef: MapDef;
  onComplete: () => void;
  reducedMotion?: boolean;
}

type Step = 'closed' | 'unsealing' | 'unrolling' | 'settled';

export function ScrollUnroll({ mapDef, onComplete, reducedMotion }: ScrollUnrollProps) {
  const [step, setStep] = useState<Step>('closed');
  const completedRef = useRef(false);

  const handleFinish = useCallback(() => {
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      handleFinish();
      return;
    }

    // Step 1: Wait brief moment on closed scroll, then break seal
    const t1 = setTimeout(() => {
      playSealBreak();
      setStep('unsealing');
    }, 350);

    // Step 2: Unroll parchment and rollers
    const t2 = setTimeout(() => {
      playScrollOpen();
      setStep('unrolling');
    }, 700);

    // Step 3: Settle
    const t3 = setTimeout(() => {
      setStep('settled');
    }, 1400);

    // Step 4: Complete transition to map canvas
    const t4 = setTimeout(() => {
      handleFinish();
    }, 1650);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [reducedMotion, handleFinish]);

  if (reducedMotion) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      onClick={handleFinish}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(ellipse at center, rgba(18, 13, 8, 0.94) 0%, rgba(9, 7, 5, 0.98) 80%)',
        cursor: 'pointer',
        userSelect: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Warm Ambient Candlelight Halos */}
      <div
        style={{
          position: 'absolute',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 185, 90, 0.12) 0%, rgba(212, 175, 55, 0.05) 45%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Unrolling Container */}
      <div
        style={{
          position: 'relative',
          width: 'min(90vw, 780px)',
          height: 'min(82vh, 640px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* =========================================================
            PHASE 1 & 2: CLOSED SCROLL (Centrally resting, then unsealing)
            ========================================================= */}
        <AnimatePresence>
          {(step === 'closed' || step === 'unsealing') && (
            <motion.div
              key="closed-scroll-mesh"
              initial={{ scale: 0.88, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.25 } }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'relative',
                width: 'clamp(280px, 45vw, 420px)',
                height: '140px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Closed Scroll Body SVG */}
              <svg
                viewBox="0 0 320 120"
                fill="none"
                style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 20px 35px rgba(0,0,0,0.85))' }}
              >
                <defs>
                  <linearGradient id="unroll-closed-parchment" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7a5b28" />
                    <stop offset="15%" stopColor="#cfb37e" />
                    <stop offset="40%" stopColor="#edd8ab" />
                    <stop offset="65%" stopColor="#f7ebcd" />
                    <stop offset="85%" stopColor="#d2b784" />
                    <stop offset="100%" stopColor="#7a5b28" />
                  </linearGradient>
                  <linearGradient id="unroll-brass" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#75561a" />
                    <stop offset="25%" stopColor="#d4af37" />
                    <stop offset="50%" stopColor="#fff2be" />
                    <stop offset="75%" stopColor="#b8932c" />
                    <stop offset="100%" stopColor="#543c0f" />
                  </linearGradient>
                </defs>

                {/* Left Brass Finial */}
                <rect x="25" y="52" width="20" height="16" rx="2" fill="#2a1a0e" />
                <rect x="16" y="48" width="10" height="24" rx="2" fill="url(#unroll-brass)" />
                <circle cx="10" cy="60" r="10" fill="url(#unroll-brass)" />
                <circle cx="8" cy="57" r="3" fill="#fff" opacity="0.6" filter="blur(0.5px)" />

                {/* Right Brass Finial */}
                <rect x="275" y="52" width="20" height="16" rx="2" fill="#2a1a0e" />
                <rect x="294" y="48" width="10" height="24" rx="2" fill="url(#unroll-brass)" />
                <circle cx="310" cy="60" r="10" fill="url(#unroll-brass)" />
                <circle cx="308" cy="57" r="3" fill="#fff" opacity="0.6" filter="blur(0.5px)" />

                {/* Main Rolled Parchment Cylinder */}
                <rect x="42" y="30" width="236" height="60" rx="3" fill="url(#unroll-closed-parchment)" />
                <ellipse cx="42" cy="60" rx="7" ry="30" fill="#6d5022" />
                <ellipse cx="278" cy="60" rx="7" ry="30" fill="url(#unroll-closed-parchment)" />

                {/* Parchment Seam Flap */}
                <path
                  d="M 46 48 Q 120 46 160 48 T 274 46 L 274 52 Q 160 54 46 52 Z"
                  fill="#faecd2"
                  opacity="0.9"
                />

                {/* Filigree Ends */}
                <line x1="52" y1="30" x2="52" y2="90" stroke="#b8962e" strokeWidth="1.2" strokeDasharray="3 2" />
                <line x1="268" y1="30" x2="268" y2="90" stroke="#b8962e" strokeWidth="1.2" strokeDasharray="3 2" />

                {/* Velvet Ribbon Wrap */}
                <rect x="148" y="29" width="24" height="62" fill="#7a1818" rx="2" />
                <line x1="150" y1="29" x2="150" y2="91" stroke="#d4af37" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="170" y1="29" x2="170" y2="91" stroke="#d4af37" strokeWidth="1" strokeDasharray="2 2" />
              </svg>

              {/* Breaking 3D Wax Seal */}
              <motion.div
                animate={
                  step === 'unsealing'
                    ? {
                        scale: [1, 1.35, 0],
                        opacity: [1, 1, 0],
                        rotate: [0, -12, 25],
                      }
                    : {}
                }
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 32%, #b52c2c, #591617)',
                  border: '1.5px solid #d4af37',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.8), 0 0 16px rgba(212,175,55,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff3db',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 'bold',
                  fontSize: '13px',
                }}
              >
                FA
              </motion.div>

              {/* Golden Sparks on Unsealing */}
              {step === 'unsealing' && (
                <motion.div
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: 2.2, opacity: [0, 0.9, 0] }}
                  transition={{ duration: 0.35 }}
                  style={{
                    position: 'absolute',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255, 230, 140, 0.9) 0%, rgba(212, 175, 55, 0.4) 40%, transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* =========================================================
            PHASE 3 & 4: DYNAMIC ROLLERS UNROLLING TO REVEAL REAL MAP
            ========================================================= */}
        <AnimatePresence>
          {(step === 'unrolling' || step === 'settled') && (
            <motion.div
              key="unfurling-map-mesh"
              initial={{ scaleY: 0.04, opacity: 0.85 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{
                duration: 0.75,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transformOrigin: 'center center',
              }}
            >
              {/* TOP ROLLER BAR (Slides upward with the unroll) */}
              <div
                style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '-2%',
                  right: '-2%',
                  height: '24px',
                  background: 'linear-gradient(180deg, #543c0f, #d4af37 30%, #fff2be 50%, #b8932c 70%, #543c0f)',
                  borderRadius: '12px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.85)',
                  zIndex: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 6px',
                }}
              >
                {/* Left Knob */}
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#d4af37', border: '1px solid #fff' }} />
                {/* Right Knob */}
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#d4af37', border: '1px solid #fff' }} />
              </div>

              {/* UNROLLING MAP CANVAS (Reveals actual map image) */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  background: '#19120a',
                  border: '2px solid rgba(184, 150, 46, 0.65)',
                  boxShadow: '0 30px 80px rgba(0,0,0,0.95), inset 0 0 60px rgba(0,0,0,0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Actual Map Image Preview being unrolled */}
                <img
                  src={mapDef.imageUrl}
                  alt={mapDef.displayId}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'sepia(0.12) contrast(1.08) brightness(0.95)',
                  }}
                />

                {/* Dark Vignette Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(ellipse at center, transparent 35%, rgba(16, 12, 8, 0.5) 75%, rgba(10, 8, 5, 0.9) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Parchment Curl Shadow across the unrolling fold */}
                <motion.div
                  initial={{ opacity: 0.8 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.65, delay: 0.2 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.6) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Unfurling Codex Stamp */}
                <motion.div
                  initial={{ opacity: 0, y: -15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                  style={{
                    position: 'absolute',
                    top: '1.25rem',
                    background: 'rgba(20, 15, 10, 0.88)',
                    border: '1px solid rgba(184, 150, 46, 0.6)',
                    borderRadius: '3px',
                    padding: '0.45rem 1.4rem',
                    textAlign: 'center',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(3px)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.65rem',
                      letterSpacing: '0.35em',
                      color: '#d4af37',
                      textTransform: 'uppercase',
                      marginBottom: '0.1rem',
                    }}
                  >
                    The Archive Unrolls
                  </div>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.15rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      color: '#fff3db',
                      textTransform: 'uppercase',
                    }}
                  >
                    {mapDef.displayId}
                  </div>
                </motion.div>
              </div>

              {/* BOTTOM ROLLER BAR (Slides downward with the unroll) */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-14px',
                  left: '-2%',
                  right: '-2%',
                  height: '24px',
                  background: 'linear-gradient(180deg, #543c0f, #d4af37 30%, #fff2be 50%, #b8932c 70%, #543c0f)',
                  borderRadius: '12px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.85)',
                  zIndex: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 6px',
                }}
              >
                {/* Left Knob */}
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#d4af37', border: '1px solid #fff' }} />
                {/* Right Knob */}
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#d4af37', border: '1px solid #fff' }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Skip Button (Click anywhere also skips) */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        whileHover={{ opacity: 1, scale: 1.05 }}
        onClick={(e) => {
          e.stopPropagation();
          handleFinish();
        }}
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          right: '2rem',
          background: 'rgba(26, 18, 12, 0.75)',
          border: '1px solid rgba(184, 150, 46, 0.4)',
          borderRadius: '3px',
          padding: '0.4rem 0.85rem',
          cursor: 'pointer',
          fontFamily: "'EB Garamond', serif",
          fontSize: '0.8rem',
          letterSpacing: '0.1em',
          color: '#e8d5b7',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
        }}
        aria-label="Skip unroll animation"
      >
        Skip Unroll →
      </motion.button>
    </motion.div>
  );
}

export default ScrollUnroll;
