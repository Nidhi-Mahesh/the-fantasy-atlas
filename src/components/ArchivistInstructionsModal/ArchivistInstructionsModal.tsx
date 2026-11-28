import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrassButton } from '../ui/BrassButton';
import { OrnamentalDivider } from '../ui/OrnamentalDivider';
import { WaxSeal } from '../ui/WaxSeal';
import { playScrollOpen, playClueClick } from '../../lib/audio';

interface ArchivistInstructionsModalProps {
  onClose: () => void;
}

export function ArchivistInstructionsModal({ onClose }: ArchivistInstructionsModalProps) {
  useEffect(() => {
    playScrollOpen();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleClose = () => {
    playClueClick();
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 250,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(0.75rem, 3vw, 2rem)',
        perspective: '1200px',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="The Archivist's Mandate"
    >
      {/* Dark occult library backdrop with subtle blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(14, 10, 6, 0.88) 0%, rgba(6, 4, 3, 0.96) 100%)',
          backdropFilter: 'blur(6px)',
        }}
      />

      {/* Weathered Parchment Missive Document */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 28, rotateX: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 16, rotateX: 4 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'relative',
          zIndex: 1,
          width: 'min(100%, 640px)',
          maxHeight: 'min(92vh, 760px)',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#f5ecd7',
          backgroundImage: `
            radial-gradient(ellipse at 15% 20%, rgba(160, 122, 60, 0.12) 0%, transparent 55%),
            radial-gradient(ellipse at 85% 80%, rgba(120, 85, 35, 0.14) 0%, transparent 60%),
            linear-gradient(180deg, #fbf4e5 0%, #f4e8cf 45%, #ecdcbc 100%)
          `,
          borderRadius: '4px',
          boxShadow: `
            0 30px 85px rgba(0, 0, 0, 0.9),
            0 10px 30px rgba(0, 0, 0, 0.7),
            inset 0 0 50px rgba(135, 95, 35, 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `,
          border: '1px solid #bf9d58',
          overflow: 'hidden',
        }}
      >
        {/* Antique Gold Inner Border Tooling */}
        <div
          style={{
            position: 'absolute',
            inset: '7px',
            border: '1px solid rgba(168, 128, 48, 0.4)',
            borderRadius: '2px',
            pointerEvents: 'none',
          }}
        />

        {/* Ornate Corner Accents */}
        <CornerGilded position="top-left" />
        <CornerGilded position="top-right" />
        <CornerGilded position="bottom-left" />
        <CornerGilded position="bottom-right" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Dismiss Instructions"
          title="Dismiss missive (Esc)"
          style={{
            position: 'absolute',
            top: '0.85rem',
            right: '0.85rem',
            background: 'none',
            border: '1px solid rgba(138, 109, 32, 0.25)',
            borderRadius: '50%',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#6e5124',
            cursor: 'pointer',
            fontSize: '0.85rem',
            lineHeight: 1,
            zIndex: 10,
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#8a6d20';
            e.currentTarget.style.color = '#2a1a0d';
            e.currentTarget.style.backgroundColor = 'rgba(138, 109, 32, 0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(138, 109, 32, 0.25)';
            e.currentTarget.style.color = '#6e5124';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          ✕
        </button>

        {/* Scrollable Content Body */}
        <div
          style={{
            overflowY: 'auto',
            padding: 'clamp(1.5rem, 3.5vw, 2.5rem) clamp(1.2rem, 3vw, 2.4rem)',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {/* Header Banner */}
          <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '0.72rem',
                letterSpacing: '0.45em',
                color: '#8a6825',
                textTransform: 'uppercase',
                marginBottom: '0.4rem',
                fontWeight: 600,
              }}
            >
              ✦ ARCHIVUM OCCULTUM · LIBER MANDATI ✦
            </div>

            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.75rem, 4vw, 2.4rem)',
                fontWeight: 400,
                color: '#2b1b0e',
                letterSpacing: '0.04em',
                lineHeight: 1.15,
                margin: '0 0 0.4rem',
                textTransform: 'uppercase',
                textShadow: '0 1px 2px rgba(255,255,255,0.7)',
              }}
            >
              The Archivist’s Mandate
            </h2>

            <p
              style={{
                fontFamily: "'EB Garamond', Georgia, serif",
                fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
                fontStyle: 'italic',
                color: '#6b4f28',
                margin: '0 auto',
                maxWidth: '460px',
                lineHeight: 1.45,
              }}
            >
              To the newly appointed custodian: heed the ancient discipline of recovering forgotten realms.
            </p>

            <div style={{ width: '220px', margin: '0.85rem auto 0' }}>
              <OrnamentalDivider />
            </div>
          </div>

          {/* Mandate Points */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem',
              marginBottom: '1.75rem',
            }}
          >
            {/* Step 1 */}
            <DirectiveCard
              numeral="I"
              title="Unfurl the Lost Cartography"
              description="Six sacred scrolls rest upon the archive tables, their true identities erased from living memory. Select any codex to spread its terrain upon the reading surface and begin your investigation."
            />

            {/* Step 2 */}
            <DirectiveCard
              numeral="II"
              title="Survey the Ground & Relics"
              description="Cast your gaze across landmarks, ruins, strongholds, and waterways. Every glowing marker harbors historical testimonies, traveler observations, and fragments of forgotten lore."
            />

            {/* Step 3 */}
            <DirectiveCard
              numeral="III"
              title="Inscribe the Field Journal"
              description="Send key evidence directly into your leather-bound journal with a single touch. Turn to The Archivist’s Notes to pen your own deductions, hypotheses, and marginalia with the ancient quill."
            />

            {/* Step 4 */}
            <DirectiveCard
              numeral="IV"
              title="Deduce & Restore at Any Time"
              description="When the true name of the realm dawns upon you, inscribe it in the restoration mantle to lift the shroud of forgetting. You need not seek out every clue—instinct and keen geographical deduction are honored equally."
            />
          </div>

          {/* Bottom Action Seal & Button */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.85rem',
              paddingTop: '0.5rem',
              borderTop: '1px dashed rgba(138, 109, 32, 0.3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <WaxSeal size={38} color="#6e1f1f" label="The Archive Seal" />
              <BrassButton size="md" onClick={handleClose}>
                ✦ Enter the Archive & Begin ✦
              </BrassButton>
            </div>

            <p
              style={{
                fontFamily: "'EB Garamond', Georgia, serif",
                fontSize: '0.82rem',
                color: '#7d6135',
                fontStyle: 'italic',
                margin: 0,
                textAlign: 'center',
              }}
            >
              This missive remains accessible at any hour via the scroll icon (📜) beside the audio controls.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function DirectiveCard({
  numeral,
  title,
  description,
}: {
  numeral: string;
  title: string;
  description: string;
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '0.9rem',
        alignItems: 'flex-start',
        background: 'rgba(255, 255, 255, 0.38)',
        border: '1px solid rgba(184, 150, 46, 0.28)',
        borderRadius: '3px',
        padding: '0.85rem 1rem',
        boxShadow: '0 2px 6px rgba(90, 60, 20, 0.05)',
      }}
    >
      {/* Antique Brass Numeral Badge */}
      <div
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '2px',
          background: 'linear-gradient(135deg, #442a15 0%, #29180c 100%)',
          border: '1px solid #bf9d58',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '0.88rem',
          fontWeight: 700,
          color: '#e8cb82',
          flexShrink: 0,
          boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
        }}
      >
        {numeral}
      </div>

      <div style={{ flex: 1 }}>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.08rem',
            fontWeight: 700,
            color: '#2a1a0c',
            letterSpacing: '0.04em',
            margin: '0 0 0.25rem',
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: "'EB Garamond', Georgia, serif",
            fontSize: '0.92rem',
            color: '#463220',
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

function CornerGilded({
  position,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const isTop = position.startsWith('top');
  const isLeft = position.endsWith('left');

  return (
    <div
      style={{
        position: 'absolute',
        top: isTop ? '3px' : undefined,
        bottom: !isTop ? '3px' : undefined,
        left: isLeft ? '3px' : undefined,
        right: !isLeft ? '3px' : undefined,
        width: '24px',
        height: '24px',
        pointerEvents: 'none',
        transform: `scale(${isLeft ? 1 : -1}, ${isTop ? 1 : -1})`,
        zIndex: 5,
        opacity: 0.65,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" style={{ width: '100%', height: '100%' }}>
        <path
          d="M 2 2 L 22 2 C 18 5, 15 9, 13 13 C 9 15, 5 18, 2 22 Z"
          fill="#52391e"
          stroke="#b8962e"
          strokeWidth="1"
        />
        <circle cx="7" cy="7" r="1.8" fill="#d4af37" />
      </svg>
    </div>
  );
}
