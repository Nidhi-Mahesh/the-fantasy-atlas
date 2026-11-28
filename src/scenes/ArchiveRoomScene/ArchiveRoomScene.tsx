import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore, useRestoredCount } from '../../state/gameStore';
import { ALL_MAPS } from '../../data';
import { ScrollItem } from './ScrollItem';
import { SoundToggle } from '../../components/ui/SoundToggle';
import { OrnamentalDivider } from '../../components/ui/OrnamentalDivider';
import { ArchivistInstructionsModal, InstructionsButton } from '../../components/ArchivistInstructionsModal';

export function ArchiveRoomScene() {
  const { mapProgress, openMap } = useGameStore();
  const restoredCount = useRestoredCount();
  const [showInstructions, setShowInstructions] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('fa_seen_instructions');
    }
    return true;
  });

  const handleCloseInstructions = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('fa_seen_instructions', '1');
    }
    setShowInstructions(false);
  };

  const handleScrollSelect = (mapId: string) => {
    openMap(mapId);
  };

  return (
    <motion.div
      key="archive"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        background: '#0d0a07',
      }}
    >
      {/* Layered archive room background */}
      <ArchiveBackground />

      {/* Atmospheric vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 25%, rgba(13,10,7,0.45) 65%, rgba(8,6,4,0.94) 100%)',
          pointerEvents: 'none',
          zIndex: 4,
        }}
        aria-hidden="true"
      />

      {/* Candle glows emanating from wall sconces */}
      <div
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 3 }}
        aria-hidden="true"
      >
        <ArchiveCandleGlow x={13} y={38} size={680} intensity={1.2} />
        <ArchiveCandleGlow x={87} y={38} size={680} intensity={1.2} />
        <ArchiveCandleGlow x={50} y={48} size={600} intensity={0.6} />
        <ArchiveCandleGlow x={50} y={82} size={750} intensity={0.4} />
      </div>

      {/* Floating Dark Academia Dust Motes */}
      <DarkAcademiaDust />

      {/* Film grain texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 5,
          opacity: 0.04,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '256px 256px',
        }}
        aria-hidden="true"
      />

      {/* Top Controls */}
      <div
        style={{
          position: 'absolute',
          top: '1.25rem',
          right: '1.5rem',
          zIndex: 25,
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
        }}
      >
        <InstructionsButton onClick={() => setShowInstructions(true)} />
        <SoundToggle />
      </div>

      {/* Main Content Area */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflowY: 'auto',
          overflowX: 'hidden',
          paddingBottom: '1rem',
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            textAlign: 'center',
            padding: '2.5rem 1.5rem 0.5rem',
            width: '100%',
          }}
        >
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(0.65rem, 1.2vw, 0.78rem)',
              letterSpacing: '0.55em',
              color: '#9c814b',
              textTransform: 'uppercase',
              marginBottom: '0.4rem',
            }}
          >
            The Great Library of Forgotten Worlds
          </div>

          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2.2rem, 5.5vw, 3.8rem)',
              fontWeight: 300,
              color: '#f0e3cc',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textShadow: '0 0 50px rgba(212, 175, 55, 0.16), 0 2px 10px rgba(0,0,0,0.95)',
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            The Archive Room
          </h1>
        </motion.div>

        {/* Restored Progress Bar & Pips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          style={{
            marginTop: '0.5rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.8rem',
            padding: '0.45rem 1.6rem',
            border: '1px solid rgba(184, 150, 46, 0.3)',
            borderRadius: '2px',
            background: 'rgba(26, 18, 12, 0.65)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
            backdropFilter: 'blur(4px)',
          }}
        >
          <span
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 'clamp(0.72rem, 1.4vw, 0.85rem)',
              letterSpacing: '0.15em',
              color: '#a38f65',
              textTransform: 'uppercase',
            }}
          >
            Restored Chronicles:
          </span>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
              fontWeight: 600,
              color: restoredCount > 0 ? '#d4af37' : '#e8d5b7',
              textShadow: restoredCount > 0 ? '0 0 20px rgba(212, 175, 55, 0.5)' : 'none',
              transition: 'color 0.5s, text-shadow 0.5s',
            }}
          >
            {restoredCount} / 6
          </span>
          <div style={{ display: 'flex', gap: '5px', marginLeft: '0.2rem' }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: i < restoredCount ? '#d4af37' : 'rgba(184, 150, 46, 0.22)',
                  boxShadow: i < restoredCount ? '0 0 8px rgba(212, 175, 55, 0.7)' : 'none',
                  transition: 'background 0.5s, box-shadow 0.5s',
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Narrative Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 'clamp(0.9rem, 1.6vw, 1.05rem)',
            fontStyle: 'italic',
            color: '#a8987b',
            textAlign: 'center',
            maxWidth: '560px',
            lineHeight: 1.6,
            padding: '0.75rem 1.5rem 0',
            marginBottom: '0',
          }}
        >
          Six ancient scrolls rest upon the reading tables. All are unsealed and available
          for study. Select any scroll to inspect its geography and recover its forgotten lore.
        </motion.p>

        {/* Ornamental Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.55, duration: 0.8 }}
          style={{
            width: 'min(100%, 480px)',
            padding: '1rem 2rem 1.25rem',
          }}
        >
          <OrnamentalDivider />
        </motion.div>

        {/* Reading Table Surface with 6 Scrolls */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            padding: '0 1.5rem 1.5rem',
            minHeight: 0,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 'min(100%, 980px)',
            }}
          >
            {/* Reading Table Backdrop */}
            <TableSurface />

            {/* Scrolls Grid: 2 rows of 3 */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(0.8rem, 2.5vh, 2rem)',
                alignItems: 'center',
                padding: '2rem 1.5rem 2.5rem',
              }}
            >
              {/* Row 1 (Maps 1-3) */}
              <div
                style={{
                  display: 'flex',
                  gap: 'clamp(0.8rem, 2.5vw, 2rem)',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                {ALL_MAPS.slice(0, 3).map((map, i) => (
                  <AnimatePresence key={map.mapId}>
                    <ScrollItem
                      mapId={map.mapId}
                      displayId={map.displayId}
                      progress={mapProgress[map.mapId]}
                      onSelect={handleScrollSelect}
                      index={i}
                    />
                  </AnimatePresence>
                ))}
              </div>

              {/* Table center grain division */}
              <div
                style={{
                  width: 'min(100%, 750px)',
                  height: '1px',
                  background:
                    'linear-gradient(90deg, transparent, rgba(184, 150, 46, 0.3), rgba(184, 150, 46, 0.3), transparent)',
                }}
              />

              {/* Row 2 (Maps 4-6) */}
              <div
                style={{
                  display: 'flex',
                  gap: 'clamp(0.8rem, 2.5vw, 2rem)',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                {ALL_MAPS.slice(3, 6).map((map, i) => (
                  <AnimatePresence key={map.mapId}>
                    <ScrollItem
                      mapId={map.mapId}
                      displayId={map.displayId}
                      progress={mapProgress[map.mapId]}
                      onSelect={handleScrollSelect}
                      index={i + 3}
                    />
                  </AnimatePresence>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Lore Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ delay: 1.1 }}
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: '0.8rem',
            fontStyle: 'italic',
            color: '#8c7750',
            textAlign: 'center',
            padding: '0 1rem 1rem',
            letterSpacing: '0.04em',
          }}
        >
          {restoredCount === 6
            ? '✦ Every forgotten realm has been recovered. The Archive is complete. ✦'
            : 'Inspect any scroll and name the realm to restore it at any time. Clues are optional.'}
        </motion.div>
      </div>

      {/* Archivist Instructions Missive Modal */}
      <AnimatePresence>
        {showInstructions && (
          <ArchivistInstructionsModal onClose={handleCloseInstructions} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TableSurface() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {/* Outer Polished Mahogany Desk Frame */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #2b1d12 0%, #1c120a 50%, #120b06 100%)',
          borderRadius: '6px',
          border: '2px solid #4a3321',
          boxShadow: '0 25px 60px rgba(0,0,0,0.85), inset 0 2px 4px rgba(255,215,140,0.15), inset 0 -4px 12px rgba(0,0,0,0.8)',
        }}
      />

      {/* Antiqued Brass Perimeter Rail */}
      <div
        style={{
          position: 'absolute',
          inset: '3px',
          borderRadius: '4px',
          border: '1px solid rgba(212, 175, 55, 0.35)',
          boxShadow: 'inset 0 0 10px rgba(0,0,0,0.6)',
        }}
      />

      {/* Inlaid Dark Green Gold-Tooled Scholar's Leather Blotter */}
      <div
        style={{
          position: 'absolute',
          inset: '8px',
          borderRadius: '3px',
          background: 'radial-gradient(ellipse at 50% 45%, #18281d 0%, #111e15 55%, #0a130e 100%)',
          boxShadow: 'inset 0 2px 15px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(0,0,0,0.6)',
        }}
      >
        {/* 24K Gold Filigree Tooling Border */}
        <div
          style={{
            position: 'absolute',
            inset: '6px',
            border: '1px solid rgba(212, 175, 55, 0.38)',
            borderRadius: '2px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '9px',
            border: '1px dashed rgba(212, 175, 55, 0.22)',
            borderRadius: '1px',
          }}
        />

        {/* Gilded Brass Corner Filigree Motifs */}
        <span style={{ position: 'absolute', top: 4, left: 6, color: '#d4af37', opacity: 0.65, fontSize: '0.75rem', lineHeight: 1 }}>✦</span>
        <span style={{ position: 'absolute', top: 4, right: 6, color: '#d4af37', opacity: 0.65, fontSize: '0.75rem', lineHeight: 1 }}>✦</span>
        <span style={{ position: 'absolute', bottom: 4, left: 6, color: '#d4af37', opacity: 0.65, fontSize: '0.75rem', lineHeight: 1 }}>✦</span>
        <span style={{ position: 'absolute', bottom: 4, right: 6, color: '#d4af37', opacity: 0.65, fontSize: '0.75rem', lineHeight: 1 }}>✦</span>

        {/* Warm Golden Candlelight Pooling on Leather */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, rgba(255, 195, 105, 0.12) 0%, rgba(255, 170, 65, 0.04) 50%, transparent 80%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
}

function ArchiveBackground() {
  return (
    <div style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
      >
        <defs>
          {/* Dark Academia Wall Gradients */}
          <linearGradient id="da-stone-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0806" />
            <stop offset="35%" stopColor="#140f0a" />
            <stop offset="70%" stopColor="#1a130d" />
            <stop offset="100%" stopColor="#0d0906" />
          </linearGradient>

          <linearGradient id="da-mahogany-vert" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e1f13" />
            <stop offset="30%" stopColor="#22160d" />
            <stop offset="70%" stopColor="#191009" />
            <stop offset="100%" stopColor="#100a06" />
          </linearGradient>

          <linearGradient id="da-panel-recess" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#100a06" />
            <stop offset="15%" stopColor="#18110b" />
            <stop offset="85%" stopColor="#150e09" />
            <stop offset="100%" stopColor="#0c0805" />
          </linearGradient>

          <linearGradient id="da-arch-depth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050608" />
            <stop offset="40%" stopColor="#0b0e14" />
            <stop offset="70%" stopColor="#12100d" />
            <stop offset="100%" stopColor="#0d0a07" />
          </linearGradient>

          <linearGradient id="da-brass-accent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9e7d32" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#634d1c" />
          </linearGradient>

          <linearGradient id="da-lightshaft-left" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255, 195, 110, 0.16)" />
            <stop offset="45%" stopColor="rgba(255, 160, 50, 0.06)" />
            <stop offset="100%" stopColor="rgba(255, 130, 20, 0.0)" />
          </linearGradient>

          <linearGradient id="da-lightshaft-right" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255, 195, 110, 0.16)" />
            <stop offset="45%" stopColor="rgba(255, 160, 50, 0.06)" />
            <stop offset="100%" stopColor="rgba(255, 130, 20, 0.0)" />
          </linearGradient>

          <radialGradient id="da-sconce-flare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 235, 180, 0.95)" />
            <stop offset="20%" stopColor="rgba(255, 180, 80, 0.55)" />
            <stop offset="55%" stopColor="rgba(255, 130, 30, 0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          <filter id="da-blur-sconce">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* 1. Base Dark Scriptorium Chamber */}
        <rect width="1440" height="900" fill="url(#da-stone-grad)" />

        {/* 2. Central Gothic Ribbed Vault & Deep Nave in Background */}
        <g opacity="0.65">
          {/* Deep central Gothic arch opening */}
          <path
            d="M 440 900 L 440 380 Q 440 110, 720 70 Q 1000 110, 1000 380 L 1000 900 Z"
            fill="url(#da-arch-depth)"
          />
          {/* Inner arch molding bevel */}
          <path
            d="M 456 900 L 456 385 Q 456 125, 720 88 Q 984 125, 984 385 L 984 900"
            fill="none"
            stroke="#2e1f13"
            strokeWidth="8"
            opacity="0.8"
          />
          <path
            d="M 470 900 L 470 395 Q 470 145, 720 110 Q 970 145, 970 395 L 970 900"
            fill="none"
            stroke="rgba(212, 175, 55, 0.2)"
            strokeWidth="2"
          />

          {/* Gothic Window Tracery & Clerestory Silhouette in deep background */}
          <g opacity="0.35">
            <circle cx="720" cy="220" r="85" fill="none" stroke="#251a10" strokeWidth="3" />
            <path d="M 720 135 L 720 305 M 635 220 L 805 220" stroke="#251a10" strokeWidth="2.5" />
            <circle cx="720" cy="220" r="45" fill="none" stroke="#251a10" strokeWidth="2" />
            {/* Soft moonlight glow through rose window */}
            <circle cx="720" cy="220" r="70" fill="rgba(140, 175, 215, 0.06)" />
          </g>

          {/* Scriptorium Vault Ceiling Ribs */}
          <path d="M 440 180 Q 720 30, 1000 180" fill="none" stroke="#1d130a" strokeWidth="6" />
          <path d="M 440 280 Q 720 110, 1000 280" fill="none" stroke="#1d130a" strokeWidth="5" />
          <path d="M 720 70 L 720 360" fill="none" stroke="#22170c" strokeWidth="4" />
        </g>

        {/* 3. Left Wall: Ornate Dark Mahogany Boiserie & Pilasters */}
        <g id="left-boiserie">
          {/* Wall background */}
          <rect x="0" y="0" width="440" height="820" fill="url(#da-mahogany-vert)" />

          {/* Large Recessed Upper Panel */}
          <rect x="30" y="85" width="220" height="380" fill="url(#da-panel-recess)" rx="2" />
          <rect x="30" y="85" width="220" height="380" fill="none" stroke="#3d2b1a" strokeWidth="3" rx="2" />
          <rect x="36" y="91" width="208" height="368" fill="none" stroke="rgba(212, 175, 55, 0.28)" strokeWidth="1" />
          <rect x="42" y="97" width="196" height="356" fill="none" stroke="#170f09" strokeWidth="2" />

          {/* Lower Wainscot Panel */}
          <rect x="30" y="495" width="220" height="310" fill="url(#da-panel-recess)" rx="2" />
          <rect x="30" y="495" width="220" height="310" fill="none" stroke="#3d2b1a" strokeWidth="3" rx="2" />
          <rect x="36" y="501" width="208" height="298" fill="none" stroke="rgba(212, 175, 55, 0.28)" strokeWidth="1" />

          {/* Classical Fluted Pilaster Column (left center) */}
          <g transform="translate(280, 68)">
            {/* Capital */}
            <rect x="0" y="0" width="80" height="18" fill="#3a2717" />
            <rect x="-4" y="0" width="88" height="5" fill="url(#da-brass-accent)" />
            {/* Shaft */}
            <rect x="6" y="18" width="68" height="734" fill="#22160d" />
            {/* Flutes */}
            {[14, 25, 36, 47, 58].map((fx) => (
              <line key={fx} x1={fx} y1="24" x2={fx} y2="746" stroke="#120c07" strokeWidth="3" />
            ))}
            {/* Base Plinth */}
            <rect x="-2" y="736" width="84" height="16" fill="#3a2717" />
          </g>
        </g>

        {/* 4. Right Wall: Symmetrical Dark Mahogany Boiserie & Pilasters */}
        <g id="right-boiserie">
          {/* Wall background */}
          <rect x="1000" y="0" width="440" height="820" fill="url(#da-mahogany-vert)" />

          {/* Large Recessed Upper Panel */}
          <rect x="1190" y="85" width="220" height="380" fill="url(#da-panel-recess)" rx="2" />
          <rect x="1190" y="85" width="220" height="380" fill="none" stroke="#3d2b1a" strokeWidth="3" rx="2" />
          <rect x="1196" y="91" width="208" height="368" fill="none" stroke="rgba(212, 175, 55, 0.28)" strokeWidth="1" />
          <rect x="1202" y="97" width="196" height="356" fill="none" stroke="#170f09" strokeWidth="2" />

          {/* Lower Wainscot Panel */}
          <rect x="1190" y="495" width="220" height="310" fill="url(#da-panel-recess)" rx="2" />
          <rect x="1190" y="495" width="220" height="310" fill="none" stroke="#3d2b1a" strokeWidth="3" rx="2" />
          <rect x="1196" y="501" width="208" height="298" fill="none" stroke="rgba(212, 175, 55, 0.28)" strokeWidth="1" />

          {/* Classical Fluted Pilaster Column (right center) */}
          <g transform="translate(1080, 68)">
            {/* Capital */}
            <rect x="0" y="0" width="80" height="18" fill="#3a2717" />
            <rect x="-4" y="0" width="88" height="5" fill="url(#da-brass-accent)" />
            {/* Shaft */}
            <rect x="6" y="18" width="68" height="734" fill="#22160d" />
            {/* Flutes */}
            {[14, 25, 36, 47, 58].map((fx) => (
              <line key={fx} x1={fx} y1="24" x2={fx} y2="746" stroke="#120c07" strokeWidth="3" />
            ))}
            {/* Base Plinth */}
            <rect x="-2" y="736" width="84" height="16" fill="#3a2717" />
          </g>
        </g>

        {/* 5. Classical Dentil Cornice Across the Top Ceiling */}
        <g id="cornice">
          <rect x="0" y="0" width="1440" height="68" fill="#261a0f" />
          <rect x="0" y="0" width="1440" height="14" fill="#181009" />
          <rect x="0" y="14" width="1440" height="4" fill="url(#da-brass-accent)" opacity="0.6" />
          {/* Dentil blocks */}
          {Array.from({ length: 48 }).map((_, i) => (
            <rect key={i} x={i * 30 + 5} y="22" width="16" height="14" fill="#160e08" rx="1" />
          ))}
          <rect x="0" y="40" width="1440" height="6" fill="#332214" />
          <rect x="0" y="64" width="1440" height="4" fill="#120b06" />
        </g>

        {/* 6. Polished Dark Flagstone Parquet Floor */}
        <g id="floor">
          <rect x="0" y="810" width="1440" height="90" fill="#0d0906" />
          <rect x="0" y="808" width="1440" height="3" fill="#281a10" />
          {/* Flagstone joints */}
          {Array.from({ length: 14 }).map((_, i) => (
            <g key={i}>
              <line x1={i * 110} y1="810" x2={i * 110} y2="900" stroke="#060403" strokeWidth="2" />
              <line x1={i * 110 + 55} y1="845" x2={i * 110 + 55} y2="900" stroke="#060403" strokeWidth="1.5" />
            </g>
          ))}
          {/* Candlelight floor reflections */}
          <ellipse cx="200" cy="855" rx="180" ry="25" fill="rgba(255, 175, 65, 0.07)" />
          <ellipse cx="1240" cy="855" rx="180" ry="25" fill="rgba(255, 175, 65, 0.07)" />
          <ellipse cx="720" cy="860" rx="350" ry="30" fill="rgba(255, 195, 95, 0.05)" />
        </g>

        {/* 7. Twin Antique Brass Wall Sconces with Candles & Flickering Flames */}
        {/* Left Sconce */}
        <g id="left-sconce" transform="translate(187, 340)">
          {/* Volumetric Candlebeam spreading across room */}
          <polygon points="0,0 250,560 -100,560" fill="url(#da-lightshaft-left)" />

          {/* Sconce Wall Rosette Mount */}
          <circle cx="0" cy="20" r="16" fill="url(#da-brass-accent)" />
          <circle cx="0" cy="20" r="11" fill="#1b1207" />
          <circle cx="0" cy="20" r="5" fill="url(#da-brass-accent)" />

          {/* Scrollwork Arms */}
          <path d="M 0 20 Q -20 15, -28 -5 Q -28 -20, -18 -25" fill="none" stroke="url(#da-brass-accent)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 0 20 Q 20 15, 28 -5 Q 28 -20, 18 -25" fill="none" stroke="url(#da-brass-accent)" strokeWidth="4.5" strokeLinecap="round" />

          {/* Left Candle & Bobeche */}
          <ellipse cx="-18" cy="-25" rx="10" ry="3.5" fill="url(#da-brass-accent)" />
          <rect x="-21" y="-55" width="6" height="30" fill="#f4ebd9" rx="1" />
          <line x1="-18" y1="-55" x2="-18" y2="-62" stroke="#2a1f14" strokeWidth="1.5" />
          {/* Flame */}
          <path d="M -18 -62 C -23 -69, -21 -78, -18 -84 C -15 -78, -13 -69, -18 -62 Z" fill="#ffe082" />
          <path d="M -18 -64 C -20 -69, -19 -74, -18 -78 C -17 -74, -16 -69, -18 -64 Z" fill="#ffffff" />
          <circle cx="-18" cy="-73" r="26" fill="url(#da-sconce-flare)" filter="url(#da-blur-sconce)" />

          {/* Right Candle & Bobeche */}
          <ellipse cx="18" cy="-25" rx="10" ry="3.5" fill="url(#da-brass-accent)" />
          <rect x="15" y="-58" width="6" height="33" fill="#f4ebd9" rx="1" />
          <line x1="18" y1="-58" x2="18" y2="-65" stroke="#2a1f14" strokeWidth="1.5" />
          {/* Flame */}
          <path d="M 18 -65 C 13 -72, 15 -81, 18 -87 C 21 -81, 23 -72, 18 -65 Z" fill="#ffe082" />
          <path d="M 18 -67 C 16 -72, 17 -77, 18 -81 C 19 -77, 20 -72, 18 -67 Z" fill="#ffffff" />
          <circle cx="18" cy="-76" r="26" fill="url(#da-sconce-flare)" filter="url(#da-blur-sconce)" />
        </g>

        {/* Right Sconce */}
        <g id="right-sconce" transform="translate(1253, 340)">
          {/* Volumetric Candlebeam spreading across room */}
          <polygon points="0,0 100,560 -250,560" fill="url(#da-lightshaft-right)" />

          {/* Sconce Wall Rosette Mount */}
          <circle cx="0" cy="20" r="16" fill="url(#da-brass-accent)" />
          <circle cx="0" cy="20" r="11" fill="#1b1207" />
          <circle cx="0" cy="20" r="5" fill="url(#da-brass-accent)" />

          {/* Scrollwork Arms */}
          <path d="M 0 20 Q -20 15, -28 -5 Q -28 -20, -18 -25" fill="none" stroke="url(#da-brass-accent)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 0 20 Q 20 15, 28 -5 Q 28 -20, 18 -25" fill="none" stroke="url(#da-brass-accent)" strokeWidth="4.5" strokeLinecap="round" />

          {/* Left Candle & Bobeche */}
          <ellipse cx="-18" cy="-25" rx="10" ry="3.5" fill="url(#da-brass-accent)" />
          <rect x="-21" y="-58" width="6" height="33" fill="#f4ebd9" rx="1" />
          <line x1="-18" y1="-58" x2="-18" y2="-65" stroke="#2a1f14" strokeWidth="1.5" />
          {/* Flame */}
          <path d="M -18 -65 C -23 -72, -21 -81, -18 -87 C -15 -81, -13 -72, -18 -65 Z" fill="#ffe082" />
          <path d="M -18 -67 C -20 -72, -19 -77, -18 -81 C -17 -77, -16 -72, -18 -67 Z" fill="#ffffff" />
          <circle cx="-18" cy="-76" r="26" fill="url(#da-sconce-flare)" filter="url(#da-blur-sconce)" />

          {/* Right Candle & Bobeche */}
          <ellipse cx="18" cy="-25" rx="10" ry="3.5" fill="url(#da-brass-accent)" />
          <rect x="15" y="-55" width="6" height="30" fill="#f4ebd9" rx="1" />
          <line x1="18" y1="-55" x2="18" y2="-62" stroke="#2a1f14" strokeWidth="1.5" />
          {/* Flame */}
          <path d="M 18 -62 C 13 -69, 15 -78, 18 -84 C 21 -78, 23 -69, 18 -62 Z" fill="#ffe082" />
          <path d="M 18 -64 C 16 -69, 17 -74, 18 -78 C 19 -74, 20 -69, 18 -64 Z" fill="#ffffff" />
          <circle cx="18" cy="-73" r="26" fill="url(#da-sconce-flare)" filter="url(#da-blur-sconce)" />
        </g>
      </svg>
    </div>
  );
}

function DarkAcademiaDust() {
  const motes = [
    { x: '18%', y: '45%', size: 3.5, dur: '12s', delay: '0s' },
    { x: '24%', y: '65%', size: 2.5, dur: '15s', delay: '2s' },
    { x: '32%', y: '35%', size: 3.0, dur: '14s', delay: '4s' },
    { x: '42%', y: '55%', size: 2.0, dur: '18s', delay: '1s' },
    { x: '50%', y: '40%', size: 3.2, dur: '13s', delay: '5s' },
    { x: '58%', y: '60%', size: 2.8, dur: '16s', delay: '3s' },
    { x: '66%', y: '38%', size: 2.4, dur: '17s', delay: '6s' },
    { x: '75%', y: '52%', size: 3.5, dur: '11s', delay: '2.5s' },
    { x: '82%', y: '42%', size: 2.6, dur: '14s', delay: '0.8s' },
    { x: '88%', y: '68%', size: 3.0, dur: '16s', delay: '4.2s' },
    { x: '15%', y: '58%', size: 2.2, dur: '19s', delay: '7s' },
    { x: '85%', y: '30%', size: 2.6, dur: '13s', delay: '1.5s' },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 6 }} aria-hidden="true">
      {motes.map((m, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: m.x,
            top: m.y,
            width: `${m.size}px`,
            height: `${m.size}px`,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #ffe699 0%, #d4af37 60%, transparent 100%)',
            boxShadow: '0 0 6px rgba(255, 215, 110, 0.8)',
            animation: `fa-mote-drift ${m.dur} ease-in-out infinite`,
            animationDelay: m.delay,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}

function ArchiveCandleGlow({
  x,
  y,
  size = 500,
  intensity = 1,
}: {
  x: number;
  y: number;
  size?: number;
  intensity?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(255,185,90,${0.11 * intensity}) 0%, rgba(255,150,50,${0.05 * intensity}) 35%, transparent 70%)`,
        pointerEvents: 'none',
        animation: 'fa-candle-flicker 5.5s ease-in-out infinite',
        animationDelay: `${(x * 0.08).toFixed(1)}s`,
      }}
    />
  );
}
