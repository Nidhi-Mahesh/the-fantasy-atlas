# Product Steering: The Fantasy Atlas

## Product Purpose
**The Fantasy Atlas** is an immersive, dark academia cartographic deduction and literary geography exploration game. Players take on the role of the newly appointed Archivist in the Great Library of Forgotten Worlds. Six ancient world maps—whose names, borders, and histories have vanished from living memory—rest upon the library reading tables. The player's goal is to unfurl each unlabelled scroll, explore geographical pins and historical markers, piece together literary and environmental clues in a leather-bound Field Journal, and deduce the true identity of each fantasy realm to restore it to the archive.

## Target Users
- **Fantasy Literature & Fiction Enthusiasts**: Fans of classic and contemporary worldbuilding (A Song of Ice and Fire / Westeros, The Lord of the Rings / Middle-Earth, The Hunger Games / Panem, The Witcher / The Continent, Harry Potter / Wizarding World, Elden Ring / Lands Between).
- **Puzzle, Mystery, and Deduction Gamers**: Fans of ambient deductive mystery titles (Return of the Obra Dinn, The Case of the Golden Idol, Strange Horticulture).
- **Dark Academia & Cartography Admirers**: Players who appreciate tactile parchment aesthetics, fountain pen marginalia, brass dials, wax seals, candlelit library ambiances, and realistic torchlight exploration.

## Core Problem
Fantasy maps are beloved cultural artifacts, but they are almost always encountered as static, labelled reference pages in the front matter of novels or wikis. When kingdom names and spoilers are printed in bold across the page, the magic of cartographic exploration is lost. The Fantasy Atlas transforms fantasy cartography into an active deductive challenge by stripping away labels and cartouches, challenging the player's memory, spatial intuition, and literary deduction to restore each world through pure environmental evidence.

## Main Features
1. **Interactive Dark Academia Landing Chamber**:
   - Dynamic torchlight illumination shroud tracking cursor position.
   - Angled medieval torch cursor aligned precisely with the flame tip hotspot.
   - Atmospheric dust motes, candle flickers, and vintage typography.
2. **The Archive Reading Room**:
   - Grand library setting featuring six 3D antique rolled parchment codices.
   - Visual wax seals that dynamically break and untie into golden ribbons upon restoration.
   - Real-time archive completion indicator (`Restored Chronicles: X / 6`).
3. **The Archivist's Mandate (Interactive Primer)**:
   - Automated ancient parchment missive introducing gameplay directives upon entering the archive.
   - Persistent scroll icon button (`📜`) beside sound controls to review instructions anytime.
4. **Cartographic Exploration & Clue Investigation**:
   - Six high-resolution, unlabelled fantasy maps (Westeros, Middle-Earth, Panem, The Continent, Hogwarts, Lands Between).
   - Interactive glowing location pins featuring multi-tiered historical fragments (First Impressions, Further Investigation, Deeper Evidence).
   - Atmospheric synthesised audio feedback (paper rustling, wax seal snaps, relic clicks, chimes).
5. **Authentic Two-Page Leather Field Journal**:
   - Realistic 3D opening tome animation with Morocco leather case and gold brass corner filigrees.
   - Two-page layout (Verso & Recto):
     - **Collected Fragments**: Chronological record of discovered evidence.
     - **The Archivist's Notes**: Auto-persisted field journal for freeform player marginalia and hypotheses.
     - **Character Journeys**: Detailed waypoint expeditions through the restored realm.
   - Authentic gold-nib quill cursor with animated click-down dip writing dynamics.
6. **Flexible Deduction & Realm Restoration**:
   - Players can guess and restore the realm at any time; finding all clues is entirely optional.
   - Robust answer normalization engine accepting book titles, series names, in-universe realm names, and common colloquial abbreviations.
   - Instant victory celebration screen with world lore summary and unlock of character journey itineraries.

## Product Principles
- **Atmosphere First**: Every visual element (parchment texture, brass trim, candle glow, wax seals) and audio cue (tactile clicks, paper rustling, chimes) must reinforce the 19th-century occult library aesthetic.
- **Respect Player Intuition**: Players should never be artificially blocked or forced to hunt down clues if they already recognize the world. Deduction can occur instantly or through meticulous note-taking.
- **Tactile Feedback**: Interactive elements should feel physical—books open with 3D depth, torches illuminate dark corners, and quills press into parchment.
- **Zero Friction & Accessibility**: Reduced motion accessibility support, persistent local storage state, and zero mandatory external logins.

## Important Constraints
- **Pure Client-Side Architecture**: Must run reliably in any modern web browser without requiring a backend database server or third-party authentication.
- **Strict Privacy**: No tracking, cookies, or real credentials stored. Game progress persists locally in browser `localStorage`.
- **Performance**: High-frame-rate animations using CSS hardware acceleration and Framer Motion, optimized image assets, and instant local state updates via Zustand.
