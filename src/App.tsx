import { AnimatePresence } from 'framer-motion';
import { useGameStore } from './state/gameStore';
import { LandingScene } from './scenes/LandingScene';
import { ArchiveRoomScene } from './scenes/ArchiveRoomScene';
import { MapScene } from './scenes/MapScene';

export default function App() {
  const currentScreen = useGameStore((s) => s.currentScreen);
  const activeMapId = useGameStore((s) => s.activeMapId);
  const returnToArchive = useGameStore((s) => s.returnToArchive);
  const navigateTo = useGameStore((s) => s.navigateTo);

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#100d09' }}>
      <AnimatePresence mode="wait">
        {currentScreen === 'landing' && (
          <LandingScene
            key="landing"
            onEnter={() => navigateTo('archive')}
          />
        )}
        {currentScreen === 'archive' && (
          <ArchiveRoomScene key="archive" />
        )}
        {currentScreen === 'map' && activeMapId && (
          <MapScene
            key={`map-${activeMapId}`}
            mapId={activeMapId}
            onReturnToArchive={returnToArchive}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
