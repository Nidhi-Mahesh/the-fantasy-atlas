import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useJournalStore, type JournalChapter } from '../../state/journalStore';
import { useGameStore } from '../../state/gameStore';
import { ALL_MAPS } from '../../data';
import { playBookOpen } from '../../lib/audio';
import quillCursor48 from '../../assets/quill-48.png';
import quillCursor32 from '../../assets/quill-32.png';
import quillCursorActive from '../../assets/quill-active-48.png';

interface JournalOverlayProps {
  mapId: string;
  onClose: () => void;
}

type JournalTab = 'fragments' | 'notes' | 'journeys';

export function JournalOverlay({ mapId, onClose }: JournalOverlayProps) {
  const chapters = useJournalStore((s) => s.chapters);
  const updateArchivistNotes = useJournalStore((s) => s.updateArchivistNotes);
  const { mapProgress } = useGameStore();
  const [activeTab, setActiveTab] = useState<JournalTab>('fragments');
  const [isDirty, setDirty] = useState(false);
  const notesTimerRef = useRef<number | null>(null);

  const chapter: JournalChapter = chapters[mapId] ?? {
    mapId,
    fragments: [],
    archivistNotes: '',
    journeyNotes: '',
  };

  const [notesDraft, setNotesDraft] = useState(chapter.archivistNotes);
  const mapDef = ALL_MAPS.find((m) => m.mapId === mapId);
  const progress = mapProgress[mapId];
  const totalLocations = mapDef?.locations.length ?? 0;
  const journalledCount = progress?.journalledLocations.length ?? 0;
  const journeysUnlocked =
    (progress?.journeysUnlocked ?? false) ||
    progress?.state === 'restored' ||
    (journalledCount >= totalLocations && totalLocations > 0);

  // Play book opening sound on mount
  useEffect(() => {
    playBookOpen();
  }, []);

  // Sync draft if mapId changes without triggering synchronous setState warning
  const prevMapIdRef = useRef(mapId);
  useEffect(() => {
    if (prevMapIdRef.current !== mapId) {
      prevMapIdRef.current = mapId;
      setNotesDraft(chapter.archivistNotes);
      setDirty(false);
    }
  }, [mapId, chapter.archivistNotes]);

  // Debounced notes persistence
  const handleNotesChange = (value: string) => {
    setNotesDraft(value);
    setDirty(true);
    if (notesTimerRef.current) {
      clearTimeout(notesTimerRef.current);
    }
    notesTimerRef.current = window.setTimeout(() => {
      updateArchivistNotes(mapId, value);
      setDirty(false);
    }, 600);
  };

  useEffect(() => {
    return () => {
      if (notesTimerRef.current) {
        clearTimeout(notesTimerRef.current);
      }
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  // Splitting content between Left Page (Verso) and Right Page (Recto)
  const fragmentsHalf = Math.ceil(chapter.fragments.length / 2);
  const leftFragments = chapter.fragments.slice(0, fragmentsHalf);
  const rightFragments = chapter.fragments.slice(fragmentsHalf);

  const journey = mapDef?.journeys[0];
  const stops = journey?.stops ?? [];
  const stopsHalf = Math.ceil(stops.length / 2);
  const leftStops = stops.slice(0, stopsHalf);
  const rightStops = stops.slice(stopsHalf);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="journal-quill-container"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(0.5rem, 2vw, 1.75rem)',
          perspective: '1600px',
          cursor: `url(${quillCursor48}) 1 47, url(${quillCursor32}) 1 30, auto`,
        }}
        onKeyDown={handleKeyDown}
      >
        {/* Scoped Quill Cursor Rules for all elements in the Journal */}
        <style>{`
          .journal-quill-container,
          .journal-quill-container *,
          .journal-quill-container button,
          .journal-quill-container textarea,
          .journal-quill-container input,
          .journal-quill-container [role="button"],
          .journal-quill-container [role="tab"] {
            cursor: url(${quillCursor48}) 1 47, url(${quillCursor32}) 1 30, auto !important;
          }
          .journal-quill-container *:active {
            cursor: url(${quillCursorActive}) 1 47, url(${quillCursor48}) 1 47, auto !important;
          }
        `}</style>
        {/* Dark atmospheric crypt backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(18, 13, 8, 0.88) 0%, rgba(8, 6, 4, 0.96) 100%)',
            backdropFilter: 'blur(5px)',
          }}
        />

        {/* 3D Opening Tome Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86, y: 32, rotateX: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.88, y: 20, rotateX: 8 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'relative',
            zIndex: 1,
            width: 'min(100%, 980px)',
            maxHeight: 'min(94vh, 860px)',
            display: 'flex',
            flexDirection: 'column',
            transformStyle: 'preserve-3d',
          }}
          role="dialog"
          aria-label="The Explorer's Journal"
        >
          {/* Outer Heavy Morocco Leather Tome Case */}
          <div
            style={{
              position: 'relative',
              borderRadius: '6px',
              padding: 'clamp(10px, 1.6vw, 16px)',
              background:
                'linear-gradient(135deg, #24160c 0%, #170d06 40%, #1e1108 75%, #120804 100%)',
              boxShadow: `
                0 35px 90px rgba(0, 0, 0, 0.85),
                0 10px 30px rgba(0, 0, 0, 0.7),
                inset 0 1px 1px rgba(255, 230, 180, 0.18),
                inset 0 0 12px rgba(0, 0, 0, 0.9)
              `,
              border: '2px solid #3d2616',
              overflow: 'visible',
            }}
          >
            {/* Embossed Gold Tooling Border on Leather */}
            <div
              style={{
                position: 'absolute',
                inset: '5px',
                border: '1px solid rgba(212, 175, 55, 0.28)',
                borderRadius: '4px',
                pointerEvents: 'none',
              }}
            />

            {/* Antique Brass Corner Filigree Protectors */}
            <CornerFiligree position="top-left" />
            <CornerFiligree position="top-right" />
            <CornerFiligree position="bottom-left" />
            <CornerFiligree position="bottom-right" />

            {/* Gilded Book Edges Visual Rim (Right & Bottom Gold Leaf Foil) */}
            <div
              style={{
                position: 'absolute',
                right: '4px',
                top: '16px',
                bottom: '16px',
                width: '6px',
                background:
                  'repeating-linear-gradient(180deg, #c4a04d 0px, #b08d3e 2px, #826322 3px, #d4b568 4px)',
                borderRadius: '1px',
                opacity: 0.8,
                boxShadow: 'inset 0 0 3px rgba(0,0,0,0.6)',
              }}
            />

            {/* Open Two-Page Parchment Manuscript Spread */}
            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#f4e7cd',
                backgroundImage: `
                  radial-gradient(ellipse at 15% 50%, rgba(139, 109, 63, 0.08) 0%, transparent 60%),
                  radial-gradient(ellipse at 85% 40%, rgba(139, 109, 63, 0.08) 0%, transparent 60%),
                  linear-gradient(90deg, #e8d7b2 0%, #f7ecd5 10%, #fbf3e4 46%, #e2d2a4 50%, #fbf3e4 54%, #f7ecd5 90%, #e8d7b2 100%)
                `,
                borderRadius: '3px',
                boxShadow: 'inset 0 0 45px rgba(110, 80, 40, 0.22), 0 4px 15px rgba(0,0,0,0.4)',
                border: '1px solid #c9b37c',
                overflow: 'hidden',
              }}
            >
              {/* Journal Header Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.1rem 2rem 0.8rem',
                  borderBottom: '1px solid rgba(138, 109, 32, 0.28)',
                  position: 'relative',
                  zIndex: 12,
                  background:
                    'linear-gradient(180deg, rgba(245, 233, 206, 0.85) 0%, rgba(240, 226, 196, 0.5) 100%)',
                }}
              >
                {/* Realm & Journal Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, #2d1e13 0%, #170d06 100%)',
                      border: '1.5px solid #d4af37',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                    }}
                  >
                    <span
                      style={{
                        color: '#d4af37',
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '1.15rem',
                        fontWeight: 700,
                      }}
                    >
                      ❦
                    </span>
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '0.65rem',
                        letterSpacing: '0.45em',
                        textTransform: 'uppercase',
                        color: '#8a6d20',
                        fontWeight: 700,
                        marginBottom: '0.1rem',
                      }}
                    >
                      The Explorer's Journal
                    </div>
                    <h2
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 'clamp(1.25rem, 2.8vw, 1.75rem)',
                        fontWeight: 600,
                        margin: 0,
                        color: '#2d1d11',
                        letterSpacing: '0.04em',
                        lineHeight: 1.1,
                      }}
                    >
                      {mapDef?.displayId ?? 'Unidentified Realm'}
                    </h2>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  aria-label="Close journal"
                  style={{
                    background: 'linear-gradient(180deg, #2a1c11, #1b110a)',
                    border: '1px solid #a88938',
                    borderRadius: '3px',
                    color: '#f0e3cc',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: '0.45rem 1rem',
                    fontFamily: "'Cormorant Garamond', serif",
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    boxShadow: '0 3px 8px rgba(0,0,0,0.3)',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#d4af37';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#a88938';
                    e.currentTarget.style.color = '#f0e3cc';
                  }}
                >
                  <span>✕</span> Close
                </button>
              </div>

              {/* Progress Summary Ribbon across the spread */}
              <div
                style={{
                  padding: '0.4rem 2rem',
                  fontFamily: "'EB Garamond', serif",
                  fontSize: '0.8rem',
                  color: '#6e5124',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(138, 109, 32, 0.2)',
                  background: 'rgba(235, 220, 185, 0.55)',
                  position: 'relative',
                  zIndex: 12,
                }}
              >
                <span>
                  Recovered Fragments:{' '}
                  <strong style={{ color: '#2d1d11' }}>{chapter.fragments.length}</strong>
                </span>
                <span>
                  Chronicles Recorded:{' '}
                  <strong style={{ color: '#2d1d11' }}>
                    {journalledCount} / {totalLocations} sites
                  </strong>
                </span>
              </div>

              {/* Illuminated Manuscript Tabs */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.4rem',
                  padding: '0.75rem 2rem 0',
                  borderBottom: '1px solid rgba(138, 109, 32, 0.25)',
                  position: 'relative',
                  zIndex: 12,
                  background:
                    'linear-gradient(180deg, rgba(235, 220, 185, 0.45) 0%, rgba(243, 230, 202, 0.1) 100%)',
                }}
              >
                {(
                  [
                    ['fragments', `📜 Collected Fragments (${chapter.fragments.length})`],
                    ['notes', "✒ The Archivist's Notes"],
                    ['journeys', '🧭 Character Journeys'],
                  ] as [JournalTab, string][]
                ).map(([tab, label]) => {
                  const isDisabled = tab === 'journeys' && !journeysUnlocked;
                  const isActive = activeTab === tab;

                  return (
                    <button
                      key={tab}
                      onClick={() => !isDisabled && setActiveTab(tab)}
                      disabled={isDisabled}
                      title={isDisabled ? 'Unlocks upon naming/restoring the realm or chronicling sites' : undefined}
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '0.82rem',
                        fontWeight: isActive ? 700 : 500,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        padding: '0.6rem 1.25rem',
                        border: '1px solid',
                        borderColor: isActive
                          ? 'rgba(138, 109, 32, 0.45) rgba(138, 109, 32, 0.45) transparent'
                          : 'transparent',
                        borderRadius: '4px 4px 0 0',
                        background: isActive
                          ? 'linear-gradient(180deg, #fbf3e4 0%, #f7ecd5 100%)'
                          : 'transparent',
                        color: isDisabled
                          ? '#b8a47e'
                          : isActive
                          ? '#2a1a0d'
                          : '#6b4f26',
                        cursor: isDisabled ? 'not-allowed' : 'pointer',
                        marginBottom: '-1px',
                        boxShadow: isActive ? '0 -2px 6px rgba(138, 109, 32, 0.12)' : 'none',
                        transition: 'all 0.2s ease',
                      }}
                      aria-selected={isActive}
                      role="tab"
                    >
                      {label}
                      {isDisabled && ' 🔒'}
                    </button>
                  );
                })}
              </div>

              {/* ===== TRUE TWO-PAGE BOOK BODY ===== */}
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  minHeight: '380px',
                  maxHeight: 'calc(90vh - 230px)',
                  overflow: 'hidden',
                  zIndex: 11,
                }}
              >
                {/* 1. LEFT PAGE (VERSO) */}
                <div
                  style={{
                    flex: 1,
                    width: 'calc(50% - 16px)',
                    overflowY: 'auto',
                    padding: '1.35rem 1.8rem 1.6rem 2rem',
                    position: 'relative',
                    borderRight: '1px solid rgba(138, 109, 32, 0.18)',
                    boxShadow: 'inset -14px 0 22px -10px rgba(70, 45, 20, 0.14)',
                  }}
                >
                  <AnimatePresence mode="wait">
                    {/* TAB 1: FRAGMENTS (LEFT PAGE) */}
                    {activeTab === 'fragments' && (
                      <motion.div
                        key="fragments-left"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.22 }}
                      >
                        <FolioHeader
                          folio="Folio I"
                          title="Transcribed Lore"
                          subtitle="Primary Recovered Fragments"
                        />

                        {leftFragments.length === 0 ? (
                          <EmptyState
                            message="No lore fragments transcribed yet."
                            hint="Explore the beacons on the map to transcribe ancient clues into this folio."
                          />
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {leftFragments.map((fragment, idx) => (
                              <FragmentCard key={fragment.clueId} fragment={fragment} idx={idx} />
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* TAB 2: NOTES (LEFT PAGE — REFERENCE & INQUIRIES DOSSIER) */}
                    {activeTab === 'notes' && (
                      <motion.div
                        key="notes-left"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.22 }}
                      >
                        <FolioHeader
                          folio="Folio I"
                          title="Field Inquiries & Leads"
                          subtitle="Reference Dossier for the Archivist"
                        />

                        {/* Deductive Questions Card */}
                        <div
                          style={{
                            marginBottom: '1.25rem',
                            padding: '1rem 1.25rem',
                            background:
                              'linear-gradient(135deg, rgba(255, 252, 245, 0.95) 0%, rgba(245, 235, 215, 0.9) 100%)',
                            border: '1px solid rgba(184, 150, 46, 0.35)',
                            borderRadius: '3px',
                            boxShadow: '0 2px 8px rgba(80, 50, 20, 0.08)',
                            borderLeft: '4px solid #8a6d20',
                          }}
                        >
                          <div
                            style={{
                              fontFamily: "'Cormorant Garamond', serif",
                              fontSize: '0.95rem',
                              fontWeight: 700,
                              color: '#2a1a0d',
                              marginBottom: '0.5rem',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                            }}
                          >
                            <span>❦</span> Archival Questions to Ponder
                          </div>
                          <ul
                            style={{
                              margin: 0,
                              paddingLeft: '1.2rem',
                              fontFamily: "'EB Garamond', Georgia, serif",
                              fontSize: '0.9rem',
                              lineHeight: 1.6,
                              color: '#422f1d',
                              fontStyle: 'italic',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '0.4rem',
                            }}
                          >
                            <li>What common thread unites the fortifications and landmarks found?</li>
                            <li>Do the clues hint at the true name and dynasty of this lost world?</li>
                            <li>Synthesize your findings and record your deductions on the facing folio page.</li>
                          </ul>
                        </div>

                        {/* Transcribed Clues Quick Reference List */}
                        <div>
                          <div
                            style={{
                              fontFamily: "'Cormorant Garamond', serif",
                              fontSize: '0.88rem',
                              fontWeight: 700,
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: '#7a5a2a',
                              marginBottom: '0.65rem',
                            }}
                          >
                            Collected Fragments Quick-Index ({chapter.fragments.length})
                          </div>

                          {chapter.fragments.length === 0 ? (
                            <p
                              style={{
                                fontFamily: "'EB Garamond', serif",
                                fontSize: '0.88rem',
                                color: '#8a7250',
                                fontStyle: 'italic',
                              }}
                            >
                              No clues transcribed yet. Scout locations upon the map to populate this index.
                            </p>
                          ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                              {chapter.fragments.map((frag) => (
                                <div
                                  key={frag.clueId}
                                  style={{
                                    padding: '0.55rem 0.8rem',
                                    background: 'rgba(255, 250, 240, 0.7)',
                                    border: '1px solid rgba(138, 109, 32, 0.22)',
                                    borderRadius: '2px',
                                  }}
                                >
                                  <div
                                    style={{
                                      fontFamily: "'Cormorant Garamond', serif",
                                      fontSize: '0.88rem',
                                      fontWeight: 600,
                                      color: '#2a1a0d',
                                      marginBottom: '0.2rem',
                                    }}
                                  >
                                    {frag.locationTitle}{' '}
                                    <span style={{ fontSize: '0.7rem', color: '#8a6d20' }}>
                                      • Clue {frag.clueOrder}
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      fontFamily: "'EB Garamond', serif",
                                      fontSize: '0.84rem',
                                      color: '#543f2a',
                                      fontStyle: 'italic',
                                      lineHeight: 1.45,
                                    }}
                                  >
                                    "{frag.clueText}"
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* TAB 3: CHARACTER JOURNEYS (LEFT PAGE — DEPARTURE & FIRST HALF) */}
                    {activeTab === 'journeys' && (
                      <motion.div
                        key="journeys-left"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.22 }}
                      >
                        <FolioHeader
                          folio="Folio I"
                          title={journey?.displayTitle ?? 'Expedition Route'}
                          subtitle="Outward Departure & Waypoints"
                        />

                        {/* Route Prelude */}
                        <div
                          style={{
                            marginBottom: '1.25rem',
                            padding: '0.85rem 1.1rem',
                            background: 'rgba(255, 252, 245, 0.85)',
                            border: '1px solid rgba(184, 150, 46, 0.3)',
                            borderRadius: '3px',
                            fontFamily: "'EB Garamond', serif",
                            fontSize: '0.92rem',
                            fontStyle: 'italic',
                            color: '#523a1a',
                            lineHeight: 1.6,
                          }}
                        >
                          "The expedition departs into the unknown wilderness, charting sacred trails across forgotten kingdoms."
                        </div>

                        {/* Waypoints 1..half */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          {leftStops.map((stop, i) => (
                            <WaypointItem
                              key={`${stop.locationId}-${i}`}
                              index={i + 1}
                              stop={stop}
                              mapDef={mapDef}
                            />
                          ))}
                        </div>

                        <div
                          style={{
                            marginTop: '1.5rem',
                            fontFamily: "'EB Garamond', serif",
                            fontSize: '0.82rem',
                            color: '#8a6d20',
                            fontStyle: 'italic',
                            textAlign: 'right',
                          }}
                        >
                          Expedition route continues on facing folio →
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 2. CENTRAL SPINE GUTTER & BOOKMARK RIBBON (CLEAN SEPARATION) */}
                <div
                  style={{
                    width: '32px',
                    flexShrink: 0,
                    position: 'relative',
                    background:
                      'linear-gradient(90deg, rgba(30, 16, 7, 0.2) 0%, rgba(15, 8, 3, 0.45) 48%, rgba(8, 4, 1, 0.65) 50%, rgba(15, 8, 3, 0.45) 52%, rgba(30, 16, 7, 0.2) 100%)',
                    boxShadow: 'inset 0 0 8px rgba(0,0,0,0.45)',
                    zIndex: 8,
                    pointerEvents: 'none',
                  }}
                >
                  {/* Silk Crimson Bookmark Ribbon Spilling Down Gutter */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '-4px',
                      left: 'calc(50% - 6px)',
                      width: '12px',
                      height: '104%',
                      background:
                        'linear-gradient(90deg, #78141b, #991d26 40%, #ba2933 65%, #78141b 100%)',
                      boxShadow: '2px 4px 8px rgba(0,0,0,0.5)',
                      zIndex: 10,
                    }}
                  >
                    {/* Gold Thread Chevron Ribbon Tip */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '-10px',
                        left: 0,
                        width: 0,
                        height: 0,
                        borderLeft: '6px solid #78141b',
                        borderRight: '6px solid #78141b',
                        borderBottom: '10px solid transparent',
                      }}
                    />
                  </div>
                </div>

                {/* 3. RIGHT PAGE (RECTO) */}
                <div
                  style={{
                    flex: 1,
                    width: 'calc(50% - 16px)',
                    overflowY: 'auto',
                    padding: '1.35rem 2rem 1.6rem 1.8rem',
                    position: 'relative',
                    borderLeft: '1px solid rgba(138, 109, 32, 0.18)',
                    boxShadow: 'inset 14px 0 22px -10px rgba(70, 45, 20, 0.14)',
                  }}
                >
                  <AnimatePresence mode="wait">
                    {/* TAB 1: FRAGMENTS (RIGHT PAGE) */}
                    {activeTab === 'fragments' && (
                      <motion.div
                        key="fragments-right"
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 6 }}
                        transition={{ duration: 0.22 }}
                      >
                        <FolioHeader
                          folio="Folio II"
                          title="Transcribed Lore"
                          subtitle="Secondary Recovered Fragments"
                        />

                        {rightFragments.length === 0 ? (
                          <div
                            style={{
                              padding: '2.5rem 1rem',
                              textAlign: 'center',
                              fontFamily: "'EB Garamond', serif",
                              color: '#7a5a2a',
                              fontStyle: 'italic',
                              fontSize: '0.92rem',
                            }}
                          >
                            {chapter.fragments.length === 0
                              ? 'Awaiting further discoveries across the uncharted borders.'
                              : 'All current fragments are recorded on the facing page.'}
                          </div>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {rightFragments.map((fragment, idx) => (
                              <FragmentCard
                                key={fragment.clueId}
                                fragment={fragment}
                                idx={idx + fragmentsHalf}
                              />
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* TAB 2: NOTES (RIGHT PAGE — ARCHIVIST'S RULED WRITING PARCHMENT) */}
                    {activeTab === 'notes' && (
                      <motion.div
                        key="notes-right"
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 6 }}
                        transition={{ duration: 0.22 }}
                        style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                      >
                        <FolioHeader
                          folio="Folio II"
                          title="Archivist's Deductions"
                          subtitle={
                            isDirty ? '• Ink drying on parchment…' : '• Inscribed in iron gall ink'
                          }
                          statusHighlight={isDirty}
                        />

                        {/* Antique Ruled Writing Surface - Contained entirely within Right Page */}
                        <div
                          style={{
                            position: 'relative',
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                          }}
                        >
                          <textarea
                            value={notesDraft}
                            onChange={(e) => handleNotesChange(e.target.value)}
                            placeholder="Inscribe your deductions here... Notes automatically persist between chronicles."
                            style={{
                              width: '100%',
                              flex: 1,
                              minHeight: '290px',
                              padding: '1.1rem 1.3rem',
                              fontFamily: "'EB Garamond', Georgia, serif",
                              fontSize: '1.02rem',
                              lineHeight: '2.1rem',
                              color: '#26170d',
                              backgroundColor: 'rgba(255, 252, 245, 0.9)',
                              backgroundImage:
                                'repeating-linear-gradient(180deg, transparent 0px, transparent 32px, rgba(138, 109, 32, 0.16) 33px)',
                              border: '1px solid rgba(138, 109, 32, 0.35)',
                              borderRadius: '3px',
                              resize: 'none',
                              outline: 'none',
                              boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.06)',
                              boxSizing: 'border-box',
                            }}
                            aria-label="Archivist's deductions"
                          />

                          <div
                            style={{
                              marginTop: '0.5rem',
                              fontSize: '0.78rem',
                              color: '#8a6d20',
                              fontFamily: "'EB Garamond', serif",
                              textAlign: 'right',
                              letterSpacing: '0.08em',
                            }}
                          >
                            {notesDraft.trim().length > 0
                              ? `✒ ${notesDraft.trim().split(/\s+/).filter(Boolean).length} words inscribed`
                              : '✒ Awaiting your quill'}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* TAB 3: CHARACTER JOURNEYS (RIGHT PAGE — ARRIVAL & DESTINATION) */}
                    {activeTab === 'journeys' && (
                      <motion.div
                        key="journeys-right"
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 6 }}
                        transition={{ duration: 0.22 }}
                      >
                        <FolioHeader
                          folio="Folio II"
                          title="Arrival & Conclusion"
                          subtitle="Waypoint Climax & Preservation"
                        />

                        {/* Waypoints half+1..end */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          {rightStops.map((stop, i) => (
                            <WaypointItem
                              key={`${stop.locationId}-${i}`}
                              index={stopsHalf + i + 1}
                              stop={stop}
                              mapDef={mapDef}
                            />
                          ))}
                        </div>

                        {/* Expedition Seal */}
                        <div
                          style={{
                            marginTop: '1.5rem',
                            padding: '1rem 1.25rem',
                            background:
                              'linear-gradient(135deg, rgba(255, 252, 245, 0.95) 0%, rgba(245, 235, 215, 0.9) 100%)',
                            border: '1px solid rgba(184, 150, 46, 0.35)',
                            borderRadius: '3px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                          }}
                        >
                          <div
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              background: 'radial-gradient(circle, #8b1c1c 0%, #631212 100%)',
                              border: '1px solid #a82c2c',
                              color: '#e8c47d',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.85rem',
                              flexShrink: 0,
                            }}
                          >
                            ❦
                          </div>
                          <div>
                            <div
                              style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: '0.95rem',
                                fontWeight: 700,
                                color: '#2a1a0d',
                              }}
                            >
                              Route Preserved in the Great Archive
                            </div>
                            <div
                              style={{
                                fontFamily: "'EB Garamond', serif",
                                fontSize: '0.82rem',
                                color: '#6e5124',
                                fontStyle: 'italic',
                              }}
                            >
                              All waypoints of this legendary expedition have been verified.
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ============================================================
   SUB-COMPONENTS FOR TWO-PAGE MANUSCRIPT FOLIOS
   ============================================================ */

function FolioHeader({
  folio,
  title,
  subtitle,
  statusHighlight,
}: {
  folio: string;
  title: string;
  subtitle: string;
  statusHighlight?: boolean;
}) {
  return (
    <div
      style={{
        paddingBottom: '0.65rem',
        marginBottom: '1rem',
        borderBottom: '1px solid rgba(138, 109, 32, 0.22)',
      }}
    >
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '0.68rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: '#8a6d20',
          fontWeight: 700,
        }}
      >
        {folio}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.4rem',
        }}
      >
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.18rem',
            fontWeight: 700,
            color: '#2a1a0d',
            margin: 0,
            letterSpacing: '0.02em',
          }}
        >
          {title}
        </h3>
        <span
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: '0.82rem',
            color: statusHighlight ? '#8b1c1c' : '#7a5a2a',
            fontStyle: 'italic',
          }}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
}

function FragmentCard({
  fragment,
  idx,
}: {
  fragment: { clueId: string; locationTitle: string; clueOrder: number; clueText: string };
  idx: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.04, duration: 0.3 }}
      style={{
        position: 'relative',
        padding: '0.95rem 1.15rem',
        background:
          'linear-gradient(135deg, rgba(255, 252, 245, 0.95) 0%, rgba(247, 238, 220, 0.9) 100%)',
        border: '1px solid rgba(184, 150, 46, 0.35)',
        borderRadius: '3px',
        boxShadow: '0 3px 10px rgba(90, 60, 20, 0.08), inset 0 1px 0 rgba(255,255,255,0.7)',
        borderLeft: '4px solid #946c24',
      }}
    >
      {/* Corner Wax Seal Stamp Accent */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          width: '18px',
          height: '18px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #8b1c1c 0%, #631212 100%)',
          border: '1px solid #a82c2c',
          boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#e8c47d',
          fontSize: '0.6rem',
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
        }}
      >
        ❦
      </div>

      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1rem',
          fontWeight: 700,
          color: '#2a1a0d',
          marginBottom: '0.3rem',
          display: 'flex',
          alignItems: 'baseline',
          gap: '0.5rem',
          paddingRight: '22px',
        }}
      >
        <span>{fragment.locationTitle}</span>
        <span
          style={{
            fontSize: '0.7rem',
            color: '#8a6d20',
            letterSpacing: '0.1em',
            fontWeight: 600,
            textTransform: 'uppercase',
          }}
        >
          • Clue {fragment.clueOrder}
        </span>
      </div>

      <p
        style={{
          fontFamily: "'EB Garamond', Georgia, serif",
          fontSize: '0.94rem',
          lineHeight: 1.62,
          fontStyle: 'italic',
          color: '#3d2b1a',
          margin: 0,
        }}
      >
        "{fragment.clueText}"
      </p>
    </motion.div>
  );
}

function WaypointItem({
  index,
  stop,
  mapDef,
}: {
  index: number;
  stop: { locationId: string; observation: string };
  mapDef: (typeof ALL_MAPS)[number] | undefined;
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '0.85rem',
        paddingLeft: '0.7rem',
        borderLeft: '2px dashed rgba(138, 109, 32, 0.4)',
        position: 'relative',
      }}
    >
      {/* Station Node Badge */}
      <div
        style={{
          position: 'absolute',
          left: '-5px',
          top: '4px',
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#8a6d20',
          border: '1.5px solid #f4e7cd',
        }}
      />

      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700,
          color: '#8a6d20',
          fontSize: '0.95rem',
          flexShrink: 0,
        }}
      >
        {index}.
      </div>

      <div>
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1rem',
            fontWeight: 700,
            color: '#2a1a0d',
            marginBottom: '0.15rem',
          }}
        >
          {mapDef?.locations.find((l) => l.locationId === stop.locationId)?.playerTitle ??
            stop.locationId}
        </div>
        <p
          style={{
            fontFamily: "'EB Garamond', Georgia, serif",
            fontSize: '0.9rem',
            lineHeight: 1.58,
            color: '#3d2b1a',
            fontStyle: 'italic',
            margin: 0,
          }}
        >
          "{stop.observation}"
        </p>
      </div>
    </div>
  );
}

function EmptyState({ message, hint }: { message: string; hint: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1rem',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: '46px',
          height: '46px',
          borderRadius: '50%',
          background: 'rgba(138, 109, 32, 0.1)',
          border: '1px solid rgba(138, 109, 32, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.4rem',
          marginBottom: '0.85rem',
          color: '#8a6d20',
        }}
      >
        📜
      </div>
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.15rem',
          fontWeight: 600,
          color: '#3d2b1a',
          marginBottom: '0.4rem',
          letterSpacing: '0.04em',
        }}
      >
        {message}
      </p>
      <p
        style={{
          fontFamily: "'EB Garamond', Georgia, serif",
          fontSize: '0.9rem',
          color: '#6e5124',
          fontStyle: 'italic',
          maxWidth: '320px',
          lineHeight: 1.55,
          margin: 0,
        }}
      >
        {hint}
      </p>
    </div>
  );
}

function CornerFiligree({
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
        top: isTop ? '2px' : undefined,
        bottom: !isTop ? '2px' : undefined,
        left: isLeft ? '2px' : undefined,
        right: !isLeft ? '2px' : undefined,
        width: '32px',
        height: '32px',
        pointerEvents: 'none',
        transform: `scale(${isLeft ? 1 : -1}, ${isTop ? 1 : -1})`,
        zIndex: 6,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" fill="none" style={{ width: '100%', height: '100%' }}>
        <path
          d="M 2 2 L 30 2 C 24 6, 20 12, 18 18 C 12 20, 6 24, 2 30 Z"
          fill="#52391e"
          stroke="#c4a04d"
          strokeWidth="1.2"
        />
        <circle cx="9" cy="9" r="2.5" fill="#d4af37" />
        <path d="M 5 15 C 10 14, 14 10, 15 5" stroke="#e8c878" strokeWidth="1" fill="none" />
      </svg>
    </div>
  );
}
