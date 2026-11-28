import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrassButton } from '../ui/BrassButton';
import { OrnamentalDivider } from '../ui/OrnamentalDivider';
import type { LocationDef } from '../../data/schema';
import type { LocationState } from '../../data/schema';
import { playClueClick, playSendToJournal } from '../../lib/audio';

interface ClueCardProps {
  location: LocationDef;
  locationState: LocationState;
  mapId: string;
  onAddToJournal: (clueId: string, clueText: string, order: number) => void;
  onClose: () => void;
  addedClueIds: Set<string>;
}

export function ClueCard({ location, locationState, mapId: _mapId, onAddToJournal, onClose, addedClueIds }: ClueCardProps) {
  const [currentClueIndex, setCurrentClueIndex] = useState(0);
  const [addedThisSession, setAddedThisSession] = useState<Set<string>>(new Set());
  const [justAdded, setJustAdded] = useState(false);

  const clue = location.clues[currentClueIndex];
  const hasNext = currentClueIndex < location.clues.length - 1;
  const hasPrev = currentClueIndex > 0;
  const isAlreadyAdded = addedClueIds.has(clue.clueId) || addedThisSession.has(clue.clueId);

  const handleAddToJournal = () => {
    if (isAlreadyAdded) return;
    playSendToJournal();
    onAddToJournal(clue.clueId, clue.text, clue.order);
    setAddedThisSession(prev => new Set(prev).add(clue.clueId));
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: '1rem',
      }}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(13, 10, 7, 0.75)',
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: -15, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'relative',
          zIndex: 1,
          width: 'min(100%, 480px)',
          perspective: '1000px',
        }}
      >
        <div
          style={{
            backgroundColor: '#e8d5a3',
            backgroundImage: `
              radial-gradient(ellipse at 20% 50%, rgba(139, 109, 63, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 30%, rgba(139, 109, 63, 0.08) 0%, transparent 45%)
            `,
            border: '1px solid #c4ab6e',
            borderRadius: '2px',
            padding: '2rem',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.3)',
            color: '#3d2b1a',
          }}
        >
          {/* Location title */}
          <div style={{ marginBottom: '0.75rem' }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '0.65rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#8a6d20',
              marginBottom: '0.3rem',
            }}>
              {locationState === 'recorded' ? '✓ Recorded in Journal' : 'Location'}
            </div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.3rem, 3vw, 1.75rem)',
              fontWeight: 600,
              color: '#3d2b1a',
              margin: 0,
              lineHeight: 1.2,
            }}>
              {location.playerTitle}
            </h2>
          </div>

          <OrnamentalDivider style={{ marginBottom: '1.25rem' }} />

          {/* Clue navigation */}
          {location.clues.length > 1 && (
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '1rem',
            }}>
              {location.clues.map((c, i) => (
                <button
                  key={c.clueId}
                  onClick={() => setCurrentClueIndex(i)}
                  style={{
                    width: '28px',
                    height: '8px',
                    borderRadius: '2px',
                    border: 'none',
                    background: i === currentClueIndex
                      ? '#8a6d20'
                      : addedClueIds.has(c.clueId) || addedThisSession.has(c.clueId)
                      ? '#3d6642'
                      : 'rgba(138, 109, 32, 0.3)',
                    cursor: 'pointer',
                    padding: 0,
                    flexShrink: 0,
                  }}
                  aria-label={`Clue fragment ${i + 1} of ${location.clues.length}`}
                />
              ))}
            </div>
          )}

          {/* Clue text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={clue.clueId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              style={{ minHeight: '100px', marginBottom: '1.5rem' }}
            >
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '0.6rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#8a6d20',
                marginBottom: '0.5rem',
              }}>
                {clue.difficulty === 'early' ? 'First Impressions' : clue.difficulty === 'intermediate' ? 'Further Investigation' : 'Deeper Evidence'}
              </div>
              <p style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                lineHeight: 1.75,
                color: '#3d2b1a',
                fontStyle: 'italic',
                margin: 0,
              }}>
                "{clue.text}"
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation and action */}
          <div style={{
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}>
            {/* Prev / Next */}
            {hasPrev && (
              <button
                onClick={() => {
                  playClueClick();
                  setCurrentClueIndex(i => i - 1);
                }}
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: '0.8rem',
                  color: '#8a6d20',
                  background: 'none',
                  border: '1px solid rgba(138, 109, 32, 0.4)',
                  borderRadius: '2px',
                  padding: '0.4rem 0.75rem',
                  cursor: 'pointer',
                  letterSpacing: '0.08em',
                }}
              >
                ← Previous
              </button>
            )}
            {hasNext && (
              <button
                onClick={() => {
                  playClueClick();
                  setCurrentClueIndex(i => i + 1);
                }}
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: '0.8rem',
                  color: '#8a6d20',
                  background: 'none',
                  border: '1px solid rgba(138, 109, 32, 0.4)',
                  borderRadius: '2px',
                  padding: '0.4rem 0.75rem',
                  cursor: 'pointer',
                  letterSpacing: '0.08em',
                }}
              >
                Next →
              </button>
            )}

            <div style={{ flex: 1 }} />

            {/* Add to journal / confirmation */}
            <AnimatePresence mode="wait">
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: '0.875rem',
                    fontStyle: 'italic',
                    color: '#2d4a2d',
                  }}
                >
                  ✓ Added to Journal
                </motion.span>
              ) : (
                <BrassButton
                  key="add"
                  onClick={handleAddToJournal}
                  size="sm"
                  disabled={isAlreadyAdded}
                  variant={isAlreadyAdded ? 'ghost' : 'primary'}
                >
                  {isAlreadyAdded ? '✓ In Journal' : 'Add to Journal'}
                </BrassButton>
              )}
            </AnimatePresence>
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close clue card"
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#8a6d20',
              fontSize: '1.1rem',
              lineHeight: 1,
              padding: '0.25rem',
              opacity: 0.6,
            }}
          >
            ✕
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
