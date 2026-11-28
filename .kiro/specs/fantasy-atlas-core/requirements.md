# Spec Requirements: The Fantasy Atlas Core

## Overview
The Fantasy Atlas is an interactive, browser-based cartographic deduction game where players explore unlabeled fantasy world maps, gather clues, record deductions in an authentic Field Journal, and restore forgotten realms by identifying their true names.

## User Stories

### 1. Landing Chamber & Atmosphere
- **As a player**, I want an atmospheric landing screen that introduces the narrative of the Great Archive so that I understand my role as the newly summoned Archivist.
- **As a player**, I want an interactive ancient torch that lights up the chamber when I move my cursor so that I experience an immersive tactile entrance into the game.

### 2. The Archive Room
- **As a player**, I want to see the library reading room with six unsealed codices so that I can choose which fantasy world to investigate.
- **As a player**, I want an immediate Archivist's Mandate (instructions missive) upon first entering the archive so that I clearly understand how to explore, record clues, and restore maps without guessing rules.
- **As a player**, I want a persistent button next to the sound controls so that I can re-read the instructions at any time.
- **As a player**, I want visual confirmation of progress (e.g. untied ribbon seals, restored banners, completion pips) as I restore worlds.

### 3. Cartographic Exploration
- **As a player**, I want each scroll to unroll smoothly onto the reading surface when selected so that the experience feels physical.
- **As a player**, I want high-resolution, unlabelled map cartography so that kingdom titles and spoilers do not give away the world immediately.
- **As a player**, I want clickable location markers that present multi-layered historical clues (First Impressions, Further Investigation, Deeper Evidence).
- **As a player**, I want to send discovered clues to my journal with one click so that I don't lose track of evidence.

### 4. The Field Journal
- **As a player**, I want a two-page 3D leather tome journal that opens with realistic animation and sound so that I feel like a scholar examining ancient papers.
- **As a player**, I want a custom quill cursor with writing dip feedback inside the journal so that interacting with notes feels authentic.
- **As a player**, I want a dedicated Archivist's Notes tab where I can type freeform thoughts and have them auto-saved between sessions.
- **As a player**, I want a Character Journeys tab that reveals canonical waypoints and expeditions once the realm is understood.

### 5. Realm Deduction & Restoration
- **As a player**, I want to guess and restore the world at any time, even before finding all clues, so that I am never artificially blocked if I already recognize the map.
- **As a player**, I want a generous answer validator that accepts common aliases, series names, in-universe realm names, and abbreviations.
- **As a player**, I want celebratory feedback upon successfully naming a realm, permanently updating its title in the archive.

## Functional Requirements
1. **FR-1: Scene Routing**: The game must support state-driven screen navigation between `landing`, `archive`, and `map` scenes with smooth transitions.
2. **FR-2: Dynamic Illumination**: On the landing scene, a custom torch element must follow the cursor, casting a warm amber glow and revealing the dark chamber beneath.
3. **FR-3: Map Rendering & Responsive Coordinates**: The map canvas must project location pins accurately using normalized percentage coordinates regardless of aspect ratio or window resize.
4. **FR-4: Clue Card Modal**: Clicking a location pin must open an inspection card displaying location lore, progressive clue tiers, and an "Add to Journal" action.
5. **FR-5: Journal Persistence**: The Field Journal must track collected fragments and persisted notes per map using browser `localStorage`.
6. **FR-6: Flexible Deduction Engine**: The answer submission input must evaluate answers against canonical titles and accepted aliases using normalized text comparison without requiring all clues to be found.
7. **FR-7: Web Audio Synthesiser**: Audio cues (clicks, seal snaps, book opens, restoration chimes) must be generated via the Web Audio API with a global mute toggle.
8. **FR-8: Accessibility**: Must provide reduced-motion fallbacks for all 3D rotations, transitions, and parallax effects.

## Acceptance Criteria
- **AC-1**: When the cursor moves on the landing screen, the torch flame tip coordinates exactly match the mouse pointer, casting illumination with a radial mask.
- **AC-2**: When entering the archive room for the first time in a session, the Archivist Instructions Modal opens automatically.
- **AC-3**: Clicking the scroll button next to the sound toggle reopens the instructions modal from both the archive room and map scenes.
- **AC-4**: In the map scene, entering a correct alias (e.g. "Westeros" or "Game of Thrones" for Codex I) immediately restores the realm, plays audio, unlocks journeys, and transitions to the victory screen.
- **AC-5**: Submitting an incorrect answer displays a non-restrictive message ("That name does not match this realm. You can guess again anytime, or explore clues if you wish.") and does not disable the restore input.
- **AC-6**: Opening the Field Journal replaces the standard cursor with the calibrated gold-nib quill cursor, which tilts on click/active states.
- **AC-7**: All unit and schema tests pass cleanly via `npm test`.
