/* ============================================================
   FANTASY ATLAS — GAME STATE STORE (Zustand)
   Tracks the current screen, map progress, and player state
   ============================================================ */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LocationState, MapState } from '../data/schema';

export type Screen = 'landing' | 'archive' | 'map';

export interface MapProgress {
  mapId: string;
  state: MapState;
  discoveredLocations: string[];  // locationIds that have been opened
  journalledLocations: string[];  // locationIds whose clues were added to journal
  journeysUnlocked: boolean;
  journeysViewed: boolean;
  answerAttempts: number;
  locationStates: Record<string, LocationState>;
}

export interface GameState {
  // Navigation
  currentScreen: Screen;
  activeMapId: string | null;

  // Map progress keyed by mapId
  mapProgress: Record<string, MapProgress>;

  // Actions
  navigateTo: (screen: Screen) => void;
  openMap: (mapId: string) => void;
  returnToArchive: () => void;
  discoverLocation: (mapId: string, locationId: string) => void;
  recordLocation: (mapId: string, locationId: string) => void;
  unlockJourneys: (mapId: string) => void;
  setJourneysViewed: (mapId: string) => void;
  submitAnswer: (mapId: string) => void;
  restoreMap: (mapId: string) => void;
  resetAll: () => void;
}

function createInitialMapProgress(mapId: string): MapProgress {
  return {
    mapId,
    // All scrolls are available immediately upon entering the archive
    state: 'available',
    discoveredLocations: [],
    journalledLocations: [],
    journeysUnlocked: false,
    journeysViewed: false,
    answerAttempts: 0,
    locationStates: {},
  };
}

const INITIAL_MAP_PROGRESS: Record<string, MapProgress> = {
  map_01: createInitialMapProgress('map_01'),
  map_02: createInitialMapProgress('map_02'),
  map_03: createInitialMapProgress('map_03'),
  map_04: createInitialMapProgress('map_04'),
  map_05: createInitialMapProgress('map_05'),
  map_06: createInitialMapProgress('map_06'),
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      currentScreen: 'landing',
      activeMapId: null,
      mapProgress: INITIAL_MAP_PROGRESS,

      navigateTo: (screen) => set({ currentScreen: screen }),

      openMap: (mapId) => {
        const progress = get().mapProgress[mapId];
        if (!progress) return;

        set((state) => ({
          currentScreen: 'map',
          activeMapId: mapId,
          mapProgress: {
            ...state.mapProgress,
            [mapId]: {
              ...state.mapProgress[mapId],
              state: state.mapProgress[mapId].state === 'available' ? 'opened' : state.mapProgress[mapId].state,
            },
          },
        }));
      },

      returnToArchive: () =>
        set({ currentScreen: 'archive', activeMapId: null }),

      discoverLocation: (mapId, locationId) => {
        set((state) => {
          const mapProg = state.mapProgress[mapId];
          if (!mapProg) return state;
          const alreadyDiscovered = mapProg.discoveredLocations.includes(locationId);
          return {
            mapProgress: {
              ...state.mapProgress,
              [mapId]: {
                ...mapProg,
                discoveredLocations: alreadyDiscovered
                  ? mapProg.discoveredLocations
                  : [...mapProg.discoveredLocations, locationId],
                locationStates: {
                  ...mapProg.locationStates,
                  [locationId]: mapProg.locationStates[locationId] === 'recorded'
                    ? 'recorded'
                    : 'discovered',
                },
              },
            },
          };
        });
      },

      recordLocation: (mapId, locationId) => {
        set((state) => {
          const mapProg = state.mapProgress[mapId];
          if (!mapProg) return state;
          const alreadyJournalled = mapProg.journalledLocations.includes(locationId);
          return {
            mapProgress: {
              ...state.mapProgress,
              [mapId]: {
                ...mapProg,
                journalledLocations: alreadyJournalled
                  ? mapProg.journalledLocations
                  : [...mapProg.journalledLocations, locationId],
                locationStates: {
                  ...mapProg.locationStates,
                  [locationId]: 'recorded',
                },
              },
            },
          };
        });
      },

      unlockJourneys: (mapId) => {
        set((state) => ({
          mapProgress: {
            ...state.mapProgress,
            [mapId]: {
              ...state.mapProgress[mapId],
              journeysUnlocked: true,
            },
          },
        }));
      },

      setJourneysViewed: (mapId) => {
        set((state) => ({
          mapProgress: {
            ...state.mapProgress,
            [mapId]: {
              ...state.mapProgress[mapId],
              journeysViewed: true,
            },
          },
        }));
      },

      submitAnswer: (mapId) => {
        set((state) => ({
          mapProgress: {
            ...state.mapProgress,
            [mapId]: {
              ...state.mapProgress[mapId],
              answerAttempts: state.mapProgress[mapId].answerAttempts + 1,
            },
          },
        }));
      },

      restoreMap: (mapId) => {
        set((state) => ({
          mapProgress: {
            ...state.mapProgress,
            [mapId]: {
              ...state.mapProgress[mapId],
              state: 'restored',
              journeysUnlocked: true,
            },
          },
        }));
      },

      resetAll: () =>
        set({
          currentScreen: 'landing',
          activeMapId: null,
          mapProgress: INITIAL_MAP_PROGRESS,
        }),
    }),
    {
      name: 'fantasy-atlas-game',
      version: 2,
      // Ensure existing localStorage entries upgrade any 'unavailable' state to 'available'
      migrate: (persistedState: unknown) => {
        const state = persistedState as Partial<GameState> | undefined;
        if (!state || !state.mapProgress) return { currentScreen: 'landing', activeMapId: null, mapProgress: INITIAL_MAP_PROGRESS };

        const updatedProgress = { ...INITIAL_MAP_PROGRESS };
        for (const key of Object.keys(updatedProgress)) {
          if (state.mapProgress[key]) {
            const oldProg = state.mapProgress[key];
            updatedProgress[key] = {
              ...oldProg,
              state: oldProg.state === 'unavailable' ? 'available' : oldProg.state,
            };
          }
        }
        return {
          ...state,
          mapProgress: updatedProgress,
        };
      },
    }
  )
);

// Derived selector hooks
export const useActiveMap = () =>
  useGameStore((s) => s.activeMapId);

export const useRestoredCount = () =>
  useGameStore((s) =>
    Object.values(s.mapProgress).filter((p) => p.state === 'restored').length
  );
