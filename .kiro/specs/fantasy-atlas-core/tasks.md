# Spec Tasks: The Fantasy Atlas Core

## Core Implementation Tasks

### 1. Foundation & Domain Modeling
- [x] Define TypeScript interfaces in `src/data/schema.ts` for Maps, Locations, Clues, Journeys, and Title Boxes.
- [x] Author comprehensive lore and clue datasets for 6 fantasy codices:
  - [x] Codex I: Westeros & The Free Cities (`src/data/maps/map_01.ts`)
  - [x] Codex II: Middle-Earth (`src/data/maps/map_02.ts`)
  - [x] Codex III: Panem & The Districts (`src/data/maps/map_03.ts`)
  - [x] Codex IV: The Continent (`src/data/maps/map_04.ts`)
  - [x] Codex V: Hogwarts & Environs (`src/data/maps/map_05.ts`)
  - [x] Codex VI: The Lands Between (`src/data/maps/map_06.ts`)
- [x] Build and integrate clean, unlabelled map cartography assets in `public/maps/`.

### 2. State & Storage Architecture
- [x] Implement `gameStore.ts` with Zustand for screen navigation and map restoration states.
- [x] Implement `journalStore.ts` with Zustand for collected fragments and debounced player marginalia.
- [x] Configure localStorage persistence across both stores with automatic rehydration.

### 3. Audio & Synthesis
- [x] Build Web Audio API synthesiser in `src/lib/audio.ts` with zero external audio file latency.
- [x] Program sound generators for:
  - [x] Clue pin click transient and celestial discovery chime (`playClueClick`)
  - [x] Whispering parchment fragment send-to-journal effect (`playSendToJournal`)
  - [x] Resonant leather tome opening sound (`playBookOpen`)
  - [x] Crisp wax seal fracture snap (`playSealBreak`)
  - [x] Parchment scroll unfurling effect (`playScrollOpen`)
  - [x] Harmonious golden realm restoration fanfare (`playRestoration`)
- [x] Build reusable `<SoundToggle />` button with localStorage mute memory.

### 4. Interactive Atmospheric Scenes
- [x] Build `LandingScene.tsx` with dark academia narrative, parchment dust motes, and enter CTA.
- [x] Implement dynamic torch cursor with real-time radial illumination mask and flame tip alignment.
- [x] Build `ArchiveRoomScene.tsx` featuring 6 3D rolled parchment codices with dynamic wax seals and completion pips.
- [x] Build `ArchivistInstructionsModal.tsx` displaying the Archivist's Mandate upon entering the archive.
- [x] Add persistent `<InstructionsButton />` beside `<SoundToggle />` across both Archive and Map HUDs.
- [x] Build `MapScene.tsx` with 3D unrolling parchment animation and HUD controls.
- [x] Build responsive `MapCanvas.tsx` calculating letterbox boundaries to accurately project location pins.

### 5. Clue Inspection & Field Journal
- [x] Build `ClueCard.tsx` modal supporting multi-tiered clues (First Impressions, Further Investigation, Deeper Evidence).
- [x] Build authentic 3D two-page `JournalOverlay.tsx` with Morocco leather case and gilded corner filigrees.
- [x] Calibrate gold-nib quill cursor (`quill-48.png` and `quill-active-48.png`) with hotspot at `(1, 47)`.
- [x] Implement debounced freeform notes editor in The Archivist's Notes tab.
- [x] Implement Character Journeys waypoint inspection unlocked upon restoration or exploration.

### 6. Answer Validation & Realm Restoration
- [x] Build `answerValidator.ts` with string normalization, punctuation stripping, and alias matching.
- [x] Eliminate restrictive clue gates: allow players to deduce and restore the realm at any time without requiring all clues.
- [x] Build victory celebration modal displaying restored canonical realm title and world summary.

### 7. Automated Verification & Quality Assurance
- [x] Create automated unit tests in `tests/answerValidator.test.mjs` verifying answer normalisation and aliases.
- [x] Create automated schema integrity tests in `tests/mapData.test.mjs` verifying coordinate bounds and assets.
- [x] Configure `"test": "node --test tests/*.test.mjs"` in `package.json`.
- [x] Enforce 0 errors and 0 warnings on `npm run lint` and `npm run build`.

## Future Roadmap (Post-Hackathon)
- [ ] Add community custom map creation tool allowing players to import custom cartography and configure pins.
- [ ] Add optional timed daily challenge mode ("Daily Codex Restoration").
- [ ] Implement audio pitch randomisation for even more organic tactile sound variations.
