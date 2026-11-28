/* ============================================================
   FANTASY ATLAS — JOURNAL STATE STORE (Zustand)
   Tracks collected clues, notes, and journey observations
   ============================================================ */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface JournalFragment {
  clueId: string;
  locationId: string;
  locationTitle: string;
  clueText: string;
  clueOrder: number;
  addedAt: number; // timestamp
}

export interface JournalChapter {
  mapId: string;
  fragments: JournalFragment[];
  archivistNotes: string;
  journeyNotes: string;
}

export interface JournalState {
  chapters: Record<string, JournalChapter>;

  // Actions
  addFragment: (mapId: string, fragment: Omit<JournalFragment, 'addedAt'>) => boolean; // returns false if duplicate
  updateArchivistNotes: (mapId: string, notes: string) => void;
  updateJourneyNotes: (mapId: string, notes: string) => void;
  getChapter: (mapId: string) => JournalChapter;
  hasFragment: (mapId: string, clueId: string) => boolean;
  clearChapter: (mapId: string) => void;
}

function createEmptyChapter(mapId: string): JournalChapter {
  return {
    mapId,
    fragments: [],
    archivistNotes: '',
    journeyNotes: '',
  };
}

export const useJournalStore = create<JournalState>()(
  persist(
    (set, get) => ({
      chapters: {},

      addFragment: (mapId, fragment) => {
        const existing = get().chapters[mapId];
        const chapter = existing ?? createEmptyChapter(mapId);

        // Deduplication by clueId
        if (chapter.fragments.some((f) => f.clueId === fragment.clueId)) {
          return false;
        }

        set((state) => ({
          chapters: {
            ...state.chapters,
            [mapId]: {
              ...chapter,
              fragments: [
                ...chapter.fragments,
                { ...fragment, addedAt: Date.now() },
              ],
            },
          },
        }));
        return true;
      },

      updateArchivistNotes: (mapId, notes) => {
        set((state) => {
          const chapter = state.chapters[mapId] ?? createEmptyChapter(mapId);
          return {
            chapters: {
              ...state.chapters,
              [mapId]: { ...chapter, archivistNotes: notes },
            },
          };
        });
      },

      updateJourneyNotes: (mapId, notes) => {
        set((state) => {
          const chapter = state.chapters[mapId] ?? createEmptyChapter(mapId);
          return {
            chapters: {
              ...state.chapters,
              [mapId]: { ...chapter, journeyNotes: notes },
            },
          };
        });
      },

      getChapter: (mapId) => {
        return get().chapters[mapId] ?? createEmptyChapter(mapId);
      },

      hasFragment: (mapId, clueId) => {
        const chapter = get().chapters[mapId];
        if (!chapter) return false;
        return chapter.fragments.some((f) => f.clueId === clueId);
      },

      clearChapter: (mapId) => {
        set((state) => ({
          chapters: {
            ...state.chapters,
            [mapId]: createEmptyChapter(mapId),
          },
        }));
      },
    }),
    {
      name: 'fantasy-atlas-journal',
      version: 1,
    }
  )
);
