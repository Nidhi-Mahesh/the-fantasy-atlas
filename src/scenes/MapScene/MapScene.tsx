import { useCallback, useEffect, useMemo, useState } from 'react';
import type React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ALL_MAPS } from '../../data';
import type { LocationDef } from '../../data/schema';
import { useGameStore } from '../../state/gameStore';
import { useJournalStore } from '../../state/journalStore';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MapCanvas } from '../../components/MapCanvas';
import { ClueCard } from '../../components/ClueCard';
import { JournalOverlay } from '../../components/JournalOverlay';
import { BrassButton } from '../../components/ui/BrassButton';
import { OrnamentalDivider } from '../../components/ui/OrnamentalDivider';
import { SoundToggle } from '../../components/ui/SoundToggle';
import { ArchivistInstructionsModal, InstructionsButton } from '../../components/ArchivistInstructionsModal';
import { validateAnswer, getAnswerFeedback } from '../../lib/answerValidator';
import { playRestoration } from '../../lib/audio';
import { ScrollUnroll } from './ScrollUnroll';

interface MapSceneProps {
  mapId: string;
  onReturnToArchive: () => void;
}

export function MapScene({ mapId, onReturnToArchive }: MapSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const mapDef = ALL_MAPS.find((m) => m.mapId === mapId)!;
  const { mapProgress, discoverLocation, recordLocation, submitAnswer, restoreMap, unlockJourneys } = useGameStore();
  const { chapters, addFragment } = useJournalStore();

  const [hasUnrolled, setHasUnrolled] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<LocationDef | null>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [answerInput, setAnswerInput] = useState('');
  const [answerFeedback, setAnswerFeedback] = useState<{ message: string; variant: 'success' | 'incorrect' } | null>(null);
  const [, setIsRestored] = useState(false);
  const [showRestoredScreen, setShowRestoredScreen] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  const progress = mapProgress[mapId];
  const chapter = chapters[mapId];
  const addedClueIds = useMemo(() => {
    const set = new Set<string>();
    chapter?.fragments.forEach((f) => set.add(f.clueId));
    return set;
  }, [chapter]);

  const journalledCount = progress?.journalledLocations.length ?? 0;
  const totalLocations = mapDef.locations.length;
  const allLocationsRecorded = journalledCount >= totalLocations && totalLocations > 0;
  const alreadyRestored = progress?.state === 'restored';

  // Journey unlock: all clues recorded, or map already restored
  const journeysUnlocked = allLocationsRecorded || alreadyRestored || (progress?.journeysUnlocked ?? false);

  // Persist journey unlock into the game store when condition is met
  useEffect(() => {
    if (allLocationsRecorded && !progress?.journeysUnlocked) {
      unlockJourneys(mapId);
    }
  }, [allLocationsRecorded, mapId, progress?.journeysUnlocked, unlockJourneys]);

  const handleLocationClick = useCallback((location: LocationDef) => {
    discoverLocation(mapId, location.locationId);
    setSelectedLocation(location);
  }, [mapId, discoverLocation]);

  const handleAddToJournal = useCallback(
    (clueId: string, clueText: string, clueOrder: number) => {
      if (!selectedLocation) return;
      const wasNew = addFragment(mapId, {
        clueId,
        locationId: selectedLocation.locationId,
        locationTitle: selectedLocation.playerTitle,
        clueText,
        clueOrder,
      });
      if (wasNew) {
        recordLocation(mapId, selectedLocation.locationId);
      }
    },
    [mapId, selectedLocation, addFragment, recordLocation]
  );

  const handleSubmitAnswer = useCallback(() => {
    if (!answerInput.trim()) return;

    submitAnswer(mapId);
    const result = validateAnswer(answerInput, mapDef);
    const feedback = getAnswerFeedback(result);
    setAnswerFeedback(feedback);

    if (result.correct) {
      playRestoration();
      restoreMap(mapId);
      setIsRestored(true);
      setTimeout(() => setShowRestoredScreen(true), 1000);
    } else {
      setTimeout(() => setAnswerFeedback(null), 4000);
    }
  }, [answerInput, mapId, mapDef, submitAnswer, restoreMap]);

  // Auto-clear incorrect feedback when input changes
  useEffect(() => {
    if (answerFeedback?.variant === 'incorrect') {
      const t = setTimeout(() => setAnswerFeedback(null), 4000);
      return () => clearTimeout(t);
    }
  }, [answerFeedback, answerInput]);

  const handleUnrollComplete = useCallback(() => {
    setHasUnrolled(true);
  }, []);

  const isLandscape = mapDef.imageWidth > mapDef.imageHeight;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'linear-gradient(180deg, #090705, #140e08 50%, #090705)',
        overflow: 'hidden',
      }}
    >
      {/* ===== SCROLL UNROLL INTRO ===== */}
      <AnimatePresence>
        {!hasUnrolled && !alreadyRestored && (
          <ScrollUnroll
            key="unroll"
            mapDef={mapDef}
            onComplete={handleUnrollComplete}
            reducedMotion={prefersReducedMotion}
          />
        )}
      </AnimatePresence>
      {/* Skip unroll if map is already restored */}
      {alreadyRestored && !hasUnrolled && (
        <InitialRender onDone={() => setHasUnrolled(true)} />
      )}

      {/* ===== MAIN MAP VIEW ===== */}
      <AnimatePresence>
        {hasUnrolled && !showRestoredScreen && (
          <motion.div
            key="map-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Top Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.85rem 1.5rem',
                gap: '1rem',
                flexWrap: 'wrap',
                zIndex: 20,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.62rem',
                    letterSpacing: '0.35em',
                    color: '#8a7035',
                    textTransform: 'uppercase',
                    marginBottom: '0.15rem',
                  }}
                >
                  The Lost Archive • {mapDef.displayId}
                </div>
                <h1
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(1.3rem, 3vw, 1.85rem)',
                    fontWeight: 400,
                    color: alreadyRestored ? '#d4af37' : '#f0e3cc',
                    letterSpacing: '0.08em',
                    margin: 0,
                    textShadow: alreadyRestored ? '0 0 16px rgba(212,175,55,0.4)' : 'none',
                  }}
                >
                  {alreadyRestored ? `✦ ${mapDef.canonicalAnswer} (Restored)` : mapDef.displayId}
                </h1>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                {/* Progress Counter */}
                <div
                  title="Recording clues is optional — you can guess and restore the realm at any time!"
                  style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: '0.85rem',
                    color: '#a8987b',
                    letterSpacing: '0.08em',
                    padding: '0.4rem 1rem',
                    border: '1px solid rgba(184, 150, 46, 0.25)',
                    borderRadius: '2px',
                    background: 'rgba(26, 18, 12, 0.6)',
                  }}
                >
                  Clues Recorded:{' '}
                  <strong style={{ color: allLocationsRecorded ? '#6db880' : '#d4af37' }}>
                    {journalledCount} / {totalLocations}
                  </strong>
                  <span style={{ fontSize: '0.74rem', color: '#8a7550', marginLeft: '0.45rem', fontStyle: 'italic' }}>
                    (optional)
                  </span>
                </div>

                <BrassButton size="sm" variant="ghost" onClick={() => setJournalOpen(true)}>
                  📖 Field Journal
                </BrassButton>

                <BrassButton size="sm" variant="ghost" onClick={onReturnToArchive}>
                  ← Back to Archive
                </BrassButton>

                <InstructionsButton onClick={() => setShowInstructions(true)} />
                <SoundToggle />
              </div>
            </div>

            {/* Map Canvas Area */}
            <div
              style={{
                flex: 1,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 1.25rem 0.5rem',
                minHeight: 0,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  maxWidth: isLandscape ? '1120px' : '860px',
                  maxHeight: '100%',
                  position: 'relative',
                }}
              >
                <MapCanvas
                  key={mapId}
                  mapId={mapId}
                  locations={mapDef.locations}
                  progress={progress}
                  onLocationClick={handleLocationClick}
                />
              </div>

              {/* Answer Submission Box — Bottom Right */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.25rem',
                  right: '1.5rem',
                  width: 'min(360px, calc(100% - 3rem))',
                  zIndex: 25,
                }}
              >
                <AnimatePresence>
                  {answerFeedback && (
                    <motion.div
                      key={answerFeedback.message}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        padding: '0.6rem 1rem',
                        marginBottom: '0.5rem',
                        background:
                          answerFeedback.variant === 'success'
                            ? 'rgba(45, 74, 45, 0.85)'
                            : 'rgba(92, 28, 28, 0.85)',
                        border: `1px solid ${
                          answerFeedback.variant === 'success' ? '#4ecdc4' : '#c66a6a'
                        }`,
                        borderRadius: '3px',
                        fontFamily: "'EB Garamond', serif",
                        fontSize: '0.85rem',
                        color: answerFeedback.variant === 'success' ? '#fff' : '#fcdcdc',
                        textAlign: 'center',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.6)',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      {answerFeedback.message}
                    </motion.div>
                  )}
                </AnimatePresence>

                {!alreadyRestored ? (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        gap: '0.5rem',
                        background: 'rgba(18, 14, 9, 0.88)',
                        padding: '0.45rem',
                        borderRadius: '4px',
                        border: '1px solid rgba(184, 150, 46, 0.35)',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                        backdropFilter: 'blur(4px)',
                        width: '100%',
                      }}
                    >
                      <input
                        type="text"
                        value={answerInput}
                        onChange={(e) => setAnswerInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSubmitAnswer()}
                        placeholder="Name this fantasy world (guess anytime)..."
                        aria-label="Name this fantasy world"
                        style={{
                          flex: 1,
                          padding: '0.55rem 0.85rem',
                          fontFamily: "'EB Garamond', serif",
                          fontSize: '0.95rem',
                          color: '#f0e3cc',
                          background: 'rgba(10, 8, 5, 0.8)',
                          border: '1px solid rgba(184, 150, 46, 0.3)',
                          borderRadius: '2px',
                          outline: 'none',
                        } as React.CSSProperties}
                      />
                      <BrassButton
                        size="sm"
                        onClick={handleSubmitAnswer}
                        disabled={!answerInput.trim()}
                      >
                        Restore
                      </BrassButton>
                    </div>
                    <div
                      style={{
                        fontFamily: "'EB Garamond', serif",
                        fontSize: '0.78rem',
                        color: '#9e8965',
                        fontStyle: 'italic',
                        textShadow: '0 1px 4px rgba(0,0,0,0.8)',
                      }}
                    >
                      Restore anytime — finding all clues is completely optional
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      background: 'rgba(26, 20, 10, 0.88)',
                      border: '1px solid #d4af37',
                      borderRadius: '4px',
                      padding: '0.65rem 1rem',
                      textAlign: 'center',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
                      backdropFilter: 'blur(4px)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '0.9rem',
                        letterSpacing: '0.1em',
                        color: '#d4af37',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                      }}
                    >
                      ✦ Realm Restored to Archive ✦
                    </span>
                  </div>
                )}
              </div>

              {/* Character Journeys Unlock Button — Bottom Left */}
              <AnimatePresence>
                {journeysUnlocked && (
                  <motion.div
                    key="journeys"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{
                      position: 'absolute',
                      bottom: '1.25rem',
                      left: '1.5rem',
                      zIndex: 25,
                    }}
                  >
                    <BrassButton size="sm" variant="ghost" onClick={() => setJournalOpen(true)}>
                      ✦ View Character Journeys
                    </BrassButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== CLUE CARD MODAL ===== */}
      <AnimatePresence>
        {selectedLocation && !journalOpen && (
          <ClueCard
            key={selectedLocation.locationId}
            location={selectedLocation}
            locationState={progress?.locationStates[selectedLocation.locationId] ?? 'notVisited'}
            mapId={mapId}
            onAddToJournal={handleAddToJournal}
            onClose={() => setSelectedLocation(null)}
            addedClueIds={addedClueIds}
          />
        )}
      </AnimatePresence>

      {/* ===== JOURNAL OVERLAY ===== */}
      <AnimatePresence>
        {journalOpen && (
          <JournalOverlay
            mapId={mapId}
            onClose={() => setJournalOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ===== ARCHIVIST INSTRUCTIONS MODAL ===== */}
      <AnimatePresence>
        {showInstructions && (
          <ArchivistInstructionsModal
            onClose={() => setShowInstructions(false)}
          />
        )}
      </AnimatePresence>

      {/* ===== RESTORATION SUCCESS SCREEN ===== */}
      <AnimatePresence>
        {showRestoredScreen && (
          <motion.div
            key="restored"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 300,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'radial-gradient(ellipse at center, rgba(35, 26, 14, 0.8) 0%, rgba(10, 8, 5, 0.98) 75%)',
              textAlign: 'center',
              padding: '2rem',
              backdropFilter: 'blur(5px)',
            }}
          >
            <motion.div
              initial={{ scale: 0.82, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                maxWidth: '560px',
                background: 'linear-gradient(180deg, #1f160e, #140e08)',
                border: '1.5px solid #d4af37',
                borderRadius: '6px',
                padding: '2.5rem 2rem',
                boxShadow: '0 25px 70px rgba(0,0,0,0.8), 0 0 40px rgba(212,175,55,0.25)',
              }}
            >
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '0.72rem',
                  letterSpacing: '0.5em',
                  color: '#d4af37',
                  textTransform: 'uppercase',
                  marginBottom: '0.8rem',
                }}
              >
                ✦ The Archive Remembers ✦
              </div>

              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(2rem, 5vw, 3.2rem)',
                  fontWeight: 300,
                  color: '#fff3db',
                  textShadow: '0 0 35px rgba(212, 175, 55, 0.5)',
                  margin: '0 0 1rem',
                  lineHeight: 1.1,
                  textTransform: 'uppercase',
                }}
              >
                {mapDef.canonicalAnswer}
              </h2>

              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
                  color: '#c9b896',
                  fontStyle: 'italic',
                  maxWidth: '460px',
                  margin: '0 auto 1.5rem',
                  lineHeight: 1.6,
                }}
              >
                {mapDef.playerDescription}
              </p>

              <OrnamentalDivider style={{ width: '280px', margin: '0 auto 1.75rem' }} />

              <div
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: '0.88rem',
                  color: '#8a7035',
                  marginBottom: '1.75rem',
                }}
              >
                {journalledCount === 0
                  ? '✦ Deduced by keen intuition before gathering clues! ✦'
                  : `${journalledCount} of ${totalLocations} sites chronicled in your field journal.`}
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <BrassButton size="md" variant="ghost" onClick={() => setShowRestoredScreen(false)}>
                  Inspect Restored Map
                </BrassButton>
                <BrassButton size="md" onClick={onReturnToArchive}>
                  Return to Archive
                </BrassButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function InitialRender({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 80);
    return () => clearTimeout(t);
  }, [onDone]);
  return null;
}

export default MapScene;
