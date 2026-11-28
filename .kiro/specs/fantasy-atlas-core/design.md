# Spec Design: The Fantasy Atlas Core

## Architecture & System Overview
The Fantasy Atlas is designed as a modular, client-side React single-page application built on Vite, TypeScript, Framer Motion, and Zustand.

```mermaid
graph TD
    App[App.tsx Screen Router] --> LandingScene[LandingScene]
    App --> ArchiveRoomScene[ArchiveRoomScene]
    App --> MapScene[MapScene]

    subgraph LandingScene
        Torch[AncientTorch Element]
        DarkShroud[Radial Shroud Mask]
        Dust[DustParticles Canvas/DOM]
    end

    subgraph ArchiveRoomScene
        Scrolls[6 Rolled Codices SVG/3D]
        ArchivePips[Restoration Progress Bar]
        InstructModal[ArchivistInstructionsModal]
    end

    subgraph MapScene
        Canvas[MapCanvas & Pins]
        ScrollUnroll[ScrollUnroll Animation]
        ClueModal[ClueCard Modal]
        Journal[JournalOverlay Tome]
        RestoreBar[Answer Input & Restore Button]
        RestoredModal[Victory Lore Screen]
    end

    subgraph StateManagement [Zustand Stores with LocalStorage]
        GameStore[gameStore: screen, activeMapId, mapProgress]
        JournalStore[journalStore: chapters, fragments, notes]
    end

    subgraph AudioEngine [Web Audio API]
        AudioContext[AudioContext & GainNodes]
        Sounds[Synthesised Effects: Clicks, Chimes, Tome, Seals]
    end

    MapScene --> GameStore
    MapScene --> JournalStore
    ArchiveRoomScene --> GameStore
    ClueModal --> JournalStore
    App --> AudioEngine
```

## Data Models (`src/data/schema.ts`)

```typescript
export type MapState = 'unavailable' | 'available' | 'opened' | 'restored';
export type ClueDifficulty = 'early' | 'intermediate' | 'distinctive';

export interface ClueDef {
  clueId: string;
  order: number;
  difficulty: ClueDifficulty;
  text: string;
}

export interface LocationDef {
  locationId: string;
  playerTitle: string;
  canonicalLocation: string;
  position: { x: number; y: number }; // Percentage 0-100
  clues: ClueDef[];
}

export interface JourneyStop {
  locationId: string;
  observation: string;
}

export interface JourneyDef {
  journeyId: string;
  characterName: string;
  characterTitle: string;
  summary: string;
  stops: JourneyStop[];
}

export interface TitleBoxDef {
  unidentifiedTitle: string;
  unidentifiedSubtitle?: string;
  restoredTitle: string;
}

export interface MapDef {
  mapId: string;
  displayId: string;
  theme: {
    seal: string;
    sealBorder: string;
    ribbon: string;
    parchment: string;
  };
  imagePath: string;
  imageWidth: number;
  imageHeight: number;
  titleBox: TitleBoxDef;
  canonicalAnswer: string;
  acceptedAnswers: string[];
  playerDescription: string;
  locations: LocationDef[];
  journeys: JourneyDef[];
}
```

## State Architecture

### 1. `gameStore.ts`
Manages global navigation and progress states:
- `currentScreen`: `'landing' | 'archive' | 'map'`
- `activeMapId`: Current map ID or `null`
- `mapProgress[mapId]`:
  - `state`: `'available' | 'opened' | 'restored'`
  - `discoveredLocations`: array of inspected location IDs
  - `journalledLocations`: array of locations whose clues were committed to journal
  - `journeysUnlocked`: boolean flag
  - `answerAttempts`: count of guesses submitted

### 2. `journalStore.ts`
Manages field journal notes and evidence:
- `chapters[mapId]`:
  - `fragments`: array of `{ clueId, locationId, locationTitle, clueText, clueOrder }`
  - `archivistNotes`: string of freeform player notes auto-saved on debounce (600ms)
  - `journeyNotes`: player observations on waypoints

## Interaction & Visual Systems

### 1. Torchlight Shroud (Landing Scene)
- Cursor tracking via `mousemove` and `touchmove`.
- Hardware-accelerated radial mask:
  `background: radial-gradient(circle 280px at ${x}px ${y}px, rgba(255, 180, 50, 0.18) 0%, rgba(18, 14, 9, 0.95) 75%)`
- Tightly cropped torch image asset (`145 × 596` px) positioned with `transformOrigin: '19px 4px'` aligning the incandescent flame tip directly with the cursor point.

### 2. Custom Quill Cursor (Journal Overlay)
- Scoped CSS rules within `.journal-quill-container`:
  - Base: `cursor: url('/quill-48.png') 1 47, url('/quill-32.png') 1 30, auto !important;`
  - Active (mouse press / typing): `cursor: url('/quill-active-48.png') 1 47, auto !important;`
  - Calibrated hotspot `(1, 47)` targets the sharp metallic tip of the nib for high precision.

### 3. Answer Normalization & Validation (`src/lib/answerValidator.ts`)
- Punctuation stripping: cleans periods, exclamation marks, question marks, commas, hyphens.
- Quote normalisation: converts typographical curly quotes to straight characters.
- Multi-space collapsing and lowercase trimming.
- Comparison against canonical answers and accepted alias arrays.
- Generates non-restrictive feedback without requiring complete fragment collection.
