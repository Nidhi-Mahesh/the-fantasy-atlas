import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ALL_MAPS } from '../../data';
import type { LocationDef } from '../../data/schema';
import type { MapProgress } from '../../state/gameStore';
import { playClueClick } from '../../lib/audio';

interface MapCanvasProps {
  mapId: string;
  locations: LocationDef[];
  progress: MapProgress;
  onLocationClick: (location: LocationDef) => void;
}

export function MapCanvas({ mapId, locations, progress, onLocationClick }: MapCanvasProps) {
  const mapDef = ALL_MAPS.find((m) => m.mapId === mapId) ?? ALL_MAPS[0];
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  // Pan & Zoom state
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const dragMovedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isRestored = progress?.state === 'restored';

  const getLocationState = (locationId: string) => {
    return progress?.locationStates[locationId] ?? 'notVisited';
  };

  // Zoom handlers
  const handleZoomIn = () => setScale((s) => Math.min(3, +(s + 0.35).toFixed(2)));
  const handleZoomOut = () => {
    setScale((s) => {
      const next = Math.max(1, +(s - 0.35).toFixed(2));
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };
  const handleResetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  // Mouse wheel zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.0015;
    setScale((prev) => {
      const next = Math.min(3.2, Math.max(1, +(prev + delta).toFixed(2)));
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  }, []);

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    setIsDragging(true);
    dragMovedRef.current = false;
    dragStartRef.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    dragMovedRef.current = true;
    const maxBound = (scale - 1) * 350;
    const newX = Math.max(-maxBound, Math.min(maxBound, e.clientX - dragStartRef.current.x));
    const newY = Math.max(-maxBound, Math.min(maxBound, e.clientY - dragStartRef.current.y));
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile
  const touchStartRef = useRef<{ dist: number; x: number; y: number } | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchStartRef.current = { dist, x: position.x, y: position.y };
    } else if (e.touches.length === 1 && scale > 1) {
      dragStartRef.current = { x: e.touches[0].clientX - position.x, y: e.touches[0].clientY - position.y };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStartRef.current) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = dist / touchStartRef.current.dist;
      setScale((s) => Math.min(3, Math.max(1, +(s * ratio).toFixed(2))));
    } else if (e.touches.length === 1 && scale > 1) {
      const maxBound = (scale - 1) * 350;
      const newX = Math.max(-maxBound, Math.min(maxBound, e.touches[0].clientX - dragStartRef.current.x));
      const newY = Math.max(-maxBound, Math.min(maxBound, e.touches[0].clientY - dragStartRef.current.y));
      setPosition({ x: newX, y: newY });
    }
  };



  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => { touchStartRef.current = null; }}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: '6px',
        overflow: 'hidden',
        background: '#14100b',
        boxShadow: '0 25px 60px rgba(0,0,0,0.8), inset 0 0 100px rgba(0,0,0,0.6)',
        border: '3px solid #3d2b1a',
        cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
        userSelect: 'none',
      }}
    >
      {/* Outer Antiqued Frame */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          border: '1px solid rgba(184, 150, 46, 0.4)',
          borderRadius: '4px',
          margin: '3px',
          pointerEvents: 'none',
          zIndex: 15,
        }}
      />

      {/* Deep Vignette Shadow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(16, 12, 8, 0.45) 80%, rgba(10, 8, 5, 0.88) 100%)',
          pointerEvents: 'none',
          zIndex: 12,
        }}
      />

      {/* Fine Parchment Fiber Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.04,
          pointerEvents: 'none',
          zIndex: 13,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Zoom / Pan Navigation Controls */}
      <div
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          zIndex: 30,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem',
          background: 'rgba(26, 18, 12, 0.85)',
          padding: '0.4rem',
          borderRadius: '4px',
          border: '1px solid rgba(184, 150, 46, 0.35)',
          boxShadow: '0 4px 14px rgba(0,0,0,0.5)',
          backdropFilter: 'blur(4px)',
        }}
      >
        <button
          onClick={(e) => { e.stopPropagation(); handleZoomIn(); }}
          title="Zoom In"
          aria-label="Zoom In"
          style={{
            width: '28px',
            height: '28px',
            background: 'none',
            border: '1px solid rgba(184, 150, 46, 0.3)',
            borderRadius: '2px',
            color: '#e8d5b7',
            cursor: 'pointer',
            fontSize: '1rem',
            lineHeight: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 600,
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(184, 150, 46, 0.2)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
        >
          +
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleZoomOut(); }}
          title="Zoom Out"
          aria-label="Zoom Out"
          style={{
            width: '28px',
            height: '28px',
            background: 'none',
            border: '1px solid rgba(184, 150, 46, 0.3)',
            borderRadius: '2px',
            color: '#e8d5b7',
            cursor: 'pointer',
            fontSize: '1rem',
            lineHeight: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 600,
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(184, 150, 46, 0.2)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
        >
          −
        </button>
        {scale > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); handleResetZoom(); }}
            title="Reset View"
            aria-label="Reset View"
            style={{
              width: '28px',
              height: '28px',
              background: 'none',
              border: '1px solid rgba(184, 150, 46, 0.3)',
              borderRadius: '2px',
              color: '#d4af37',
              cursor: 'pointer',
              fontSize: '0.75rem',
              lineHeight: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'EB Garamond', serif",
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(184, 150, 46, 0.2)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
          >
            ⟲
          </button>
        )}
      </div>

      {/* Drag hint indicator when zoomed in */}
      {scale > 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: '0.85rem',
            left: '1rem',
            zIndex: 30,
            fontFamily: "'EB Garamond', serif",
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            color: 'rgba(232, 213, 183, 0.7)',
            background: 'rgba(18, 14, 9, 0.8)',
            padding: '0.25rem 0.6rem',
            borderRadius: '2px',
            border: '1px solid rgba(184, 150, 46, 0.25)',
            pointerEvents: 'none',
          }}
        >
          {Math.round(scale * 100)}% • Drag to Pan
        </div>
      )}

      {/* Transformable Map Surface */}
      <motion.div
        animate={{
          scale,
          x: position.x,
          y: position.y,
        }}
        transition={{
          type: isDragging ? 'tween' : 'spring',
          damping: 24,
          stiffness: 260,
          duration: isDragging ? 0 : 0.25,
        }}
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          transformOrigin: 'center center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Unified SVG Canvas: Image and Pins share identical coordinates */}
        <svg
          viewBox={`0 0 ${mapDef.imageWidth} ${mapDef.imageHeight}`}
          preserveAspectRatio="xMidYMid meet"
          style={{
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            display: 'block',
            filter: 'drop-shadow(0 0 30px rgba(0,0,0,0.7))',
          }}
        >
          <defs>
            <linearGradient id="journey-path-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#f3e5ab" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#b8962e" stopOpacity="0.85" />
            </linearGradient>
            <filter id="journey-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="pin-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.8" />
            </filter>
            <filter id="marker-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="recorded-pin-grad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#c93839" />
              <stop offset="60%" stopColor="#8a1c1d" />
              <stop offset="100%" stopColor="#4a0f10" />
            </radialGradient>
            <radialGradient id="discovered-pin-grad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fff3b0" />
              <stop offset="50%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#8c6d1d" />
            </radialGradient>
            <radialGradient id="unexplored-pin-grad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#e8d5a3" />
              <stop offset="70%" stopColor="#9c814b" />
              <stop offset="100%" stopColor="#4a3b1d" />
            </radialGradient>
          </defs>

          {/* Cleaned Map Image */}
          <image
            href={mapDef.imageUrl}
            x={0}
            y={0}
            width={mapDef.imageWidth}
            height={mapDef.imageHeight}
            preserveAspectRatio="none"
            style={{
              filter: 'sepia(0.06) contrast(1.04) brightness(0.97)',
            }}
          />

          {/* SVG Journey Paths */}
          {progress?.journeysUnlocked && mapDef.journeys?.length > 0 && mapDef.journeys.map((journey) => {
            const pts = journey.stops
              .map((s) => locations.find((l) => l.locationId === s.locationId))
              .filter((l): l is LocationDef => Boolean(l))
              .map((l) => `${(l.position.x / 100) * mapDef.imageWidth},${(l.position.y / 100) * mapDef.imageHeight}`);

            if (pts.length < 2) return null;
            return (
              <g key={journey.journeyId} filter="url(#journey-glow)">
                <polyline
                  points={pts.join(' ')}
                  fill="none"
                  stroke="url(#journey-path-gold)"
                  strokeWidth="3"
                  strokeDasharray="7 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

          {/* Archival Title Cartouche */}
          {mapDef.titleBox && (
            <foreignObject
              x={(mapDef.titleBox.x / 100) * mapDef.imageWidth}
              y={(mapDef.titleBox.y / 100) * mapDef.imageHeight}
              width={(mapDef.titleBox.width / 100) * mapDef.imageWidth}
              height={(mapDef.titleBox.height / 100) * mapDef.imageHeight}
              style={{ overflow: 'visible', pointerEvents: 'auto' }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px 8px',
                  borderRadius: '3px',
                  background: isRestored
                    ? 'linear-gradient(135deg, rgba(42,32,18,0.95), rgba(61,43,22,0.95) 50%, rgba(34,24,14,0.95))'
                    : 'linear-gradient(135deg, rgba(30,21,13,0.92), rgba(41,28,16,0.92) 50%, rgba(26,18,8,0.92))',
                  border: isRestored ? '1.5px solid #d4af37' : '1px solid #8a6d20',
                  boxShadow: isRestored
                    ? '0 0 20px rgba(212, 175, 55, 0.5), inset 0 0 10px rgba(212, 175, 55, 0.2)'
                    : '0 4px 14px rgba(0,0,0,0.6)',
                  textAlign: 'center',
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.62rem',
                    letterSpacing: '0.2em',
                    color: isRestored ? '#d4af37' : '#9c814b',
                    textTransform: 'uppercase',
                    lineHeight: 1,
                    marginBottom: '2px',
                  }}
                >
                  {isRestored ? '✦ RESTORED ARCHIVE ✦' : 'ARCHIVUM IMPERIUM'}
                </div>
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: isRestored ? '#fff1cc' : '#e8d5b7',
                    textTransform: 'uppercase',
                    textShadow: isRestored ? '0 0 8px rgba(212,175,55,0.7)' : 'none',
                    lineHeight: 1.15,
                  }}
                >
                  {isRestored ? mapDef.titleBox.restoredTitle : mapDef.titleBox.unidentifiedTitle}
                </div>
                {mapDef.titleBox.unidentifiedSubtitle && !isRestored && (
                  <div
                    style={{
                      fontFamily: "'EB Garamond', serif",
                      fontSize: '0.58rem',
                      fontStyle: 'italic',
                      color: '#a38f65',
                      letterSpacing: '0.04em',
                      marginTop: '2px',
                      lineHeight: 1,
                    }}
                  >
                    {mapDef.titleBox.unidentifiedSubtitle}
                  </div>
                )}
              </div>
            </foreignObject>
          )}

          {/* Interactive Location Marker Pins */}
          {locations.map((location) => {
            const locState = getLocationState(location.locationId);
            const isHovered = hoveredLocation === location.locationId;
            const isRecorded = locState === 'recorded';
            const isDiscovered = locState === 'discovered';
            const px = (location.position.x / 100) * mapDef.imageWidth;
            const py = (location.position.y / 100) * mapDef.imageHeight;

            const radius = isRecorded ? 11 : isDiscovered ? 10 : 9;

            return (
              <g
                key={location.locationId}
                transform={`translate(${px}, ${py})`}
                style={{ cursor: 'pointer', pointerEvents: 'auto' }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragMovedRef.current) return;
                  playClueClick();
                  onLocationClick(location);
                }}
                onMouseEnter={() => setHoveredLocation(location.locationId)}
                onMouseLeave={() => setHoveredLocation(null)}
              >
                {/* Hit target circle */}
                <circle r={22} fill="transparent" />

                {/* Pulsing Beacon Ring for unvisited */}
                {!isDiscovered && !isRecorded && (
                  <circle
                    r={14}
                    fill="none"
                    stroke="rgba(212, 175, 55, 0.75)"
                    strokeWidth="1.5"
                  >
                    <animate attributeName="r" values="9;18;9" dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.9;0.15;0.9" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                )}

                {/* Discovered Gold Glow Halo */}
                {isDiscovered && !isRecorded && (
                  <circle
                    r={16}
                    fill="rgba(212, 175, 55, 0.4)"
                    filter="url(#marker-glow)"
                  />
                )}

                {/* Outer Ring */}
                <circle
                  r={radius + 2}
                  fill="none"
                  stroke={isRecorded ? '#d4af37' : isDiscovered ? '#fff' : 'rgba(212, 175, 55, 0.5)'}
                  strokeWidth="1.2"
                />

                {/* Core Pin Disc */}
                <circle
                  r={radius}
                  fill={isRecorded ? 'url(#recorded-pin-grad)' : isDiscovered ? 'url(#discovered-pin-grad)' : 'url(#unexplored-pin-grad)'}
                  stroke={isRecorded ? '#d4af37' : isDiscovered ? '#ffffff' : '#2a1f14'}
                  strokeWidth="1.6"
                  filter="url(#pin-shadow)"
                />

                {/* Inner Glyph */}
                <text
                  x={0}
                  y={0}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isRecorded ? '#fff1cc' : isDiscovered ? '#2a1f14' : '#14100b'}
                  fontSize={isRecorded ? '11px' : '9px'}
                  fontWeight="bold"
                  fontFamily="'EB Garamond', serif"
                  pointerEvents="none"
                >
                  {isRecorded ? '✦' : isDiscovered ? '◈' : '•'}
                </text>

                {/* Hover Tooltip */}
                {isHovered && (
                  <g transform="translate(0, -26)" pointerEvents="none" style={{ zIndex: 50 }}>
                    <rect
                      x={-75}
                      y={-28}
                      width={150}
                      height={30}
                      rx={3}
                      fill="rgba(18, 14, 9, 0.94)"
                      stroke="rgba(212, 175, 55, 0.65)"
                      strokeWidth="1"
                      filter="url(#pin-shadow)"
                    />
                    <text
                      x={0}
                      y={-14}
                      textAnchor="middle"
                      fill="#f3e5ab"
                      fontFamily="'Cormorant Garamond', serif"
                      fontSize="11px"
                      fontWeight="600"
                      letterSpacing="0.04em"
                    >
                      {location.playerTitle}
                    </text>
                    <text
                      x={0}
                      y={-3}
                      textAnchor="middle"
                      fill={isRecorded ? '#d4af37' : isDiscovered ? '#ffe082' : '#a3967c'}
                      fontFamily="'EB Garamond', serif"
                      fontSize="8.5px"
                      fontStyle="italic"
                    >
                      {isRecorded ? 'Recorded in Journal' : isDiscovered ? 'Discovered • Click to Read' : 'Unexplored Site'}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </motion.div>
    </div>
  );
}
export default MapCanvas;
