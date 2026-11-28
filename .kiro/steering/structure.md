# Structure Steering: The Fantasy Atlas

## Repository Structure Overview

```
.
├── .kiro/                           # Kiro development specs, steering, and workflow hooks
│   ├── hooks/                       # Workflow automation hooks
│   ├── specs/                       # Feature specifications
│   │   └── fantasy-atlas-core/      # Core game specifications (requirements, design, tasks)
│   └── steering/                    # Project-level steering documentation (product, tech, structure)
├── docs/                            # In-depth architectural, installation, and user guides
│   ├── ARCHITECTURE.md              # System design, data flow, state hierarchy, component architecture
│   ├── DEPLOYMENT.md                # Static deployment instructions (Vercel, GitHub Pages, Netlify)
│   ├── INSTALLATION.md              # Local development setup and dependency management
│   ├── KIRO_DEVELOPMENT.md          # Guide on Kiro spec-driven development and workflow
│   ├── TESTING.md                   # Automated and manual verification procedures
│   ├── TROUBLESHOOTING.md           # Diagnostics, common errors, and resolution guide
│   └── USER_GUIDE.md                # Comprehensive gameplay manual and archivist lore walkthrough
├── public/                          # Static public assets served directly by Vite
│   ├── favicon.svg                  # Application icon
│   ├── icons.svg                    # SVG sprite symbols
│   ├── maps/                        # High-resolution, unlabelled clean map assets (map_01.jpg .. map_06.jpg)
│   ├── quill-32.png                 # 32px fallback cursor asset
│   ├── quill-48.png                 # 48px calibrated quill cursor asset (hotspot at 1, 47)
│   ├── quill-64.png                 # 64px high-res cursor asset
│   ├── quill-active-48.png          # 48px dipping/clicking cursor asset
│   ├── quill.png                    # High-resolution transparent quill asset
│   └── torch.png                    # Calibrated ancient flame torch asset
├── src/                             # Application source code
│   ├── assets/                      # Bundled image assets imported into components
│   ├── components/                  # Reusable UI and modal components
│   │   ├── ArchivistInstructionsModal/ # Welcome missive and persistent instructions modal + button
│   │   ├── ClueCard/                # Location inspection card and fragment recorder
│   │   ├── JournalOverlay/          # Authentic 3D two-page leather tome field journal
│   │   ├── MapCanvas/               # Responsive map renderer with coordinate pin projection
│   │   └── ui/                      # Design system primitives (BrassButton, WaxSeal, ParchmentPanel, etc.)
│   ├── data/                        # Static game definitions and cartographic lore
│   │   ├── maps/                    # Map definitions (map_01.ts to map_06.ts)
│   │   ├── index.ts                 # ALL_MAPS aggregated registry
│   │   └── schema.ts                # TypeScript domain models (MapDef, LocationDef, ClueDef, etc.)
│   ├── hooks/                       # Custom React hooks (useReducedMotion, usePersistentState)
│   ├── lib/                         # Core utility libraries
│   │   ├── answerValidator.ts       # Text normalization and answer deduction validator
│   │   └── audio.ts                 # Web Audio API synthesiser and acoustic sound effects
│   ├── scenes/                      # Top-level screen views
│   │   ├── ArchiveRoomScene/        # Library reading room with 6 rolled codices
│   │   ├── LandingScene/            # Dark academia entry screen with torchlight mechanic
│   │   └── MapScene/                # Unrolled map inspection, restoration mantle, and HUD
│   ├── state/                       # Zustand global stores
│   │   ├── gameStore.ts             # Screen navigation, map progress, visited locations, and restored states
│   │   └── journalStore.ts          # Collected fragments, written notes, and journey progress
│   ├── styles/                      # CSS design tokens, textures, and global styles
│   ├── App.tsx                      # Top-level screen router
│   ├── index.css                    # Base styling and font imports
│   └── main.tsx                     # React application entry point
├── submission/                      # Kiroween 2026 Hackathon submission documents
│   ├── BLOG_POST_OUTLINE.md         # Public blog post outline
│   ├── DEMO_SCRIPT.md               # 3-minute video presentation script with narration and timestamps
│   ├── DEVPOST_DESCRIPTION.md       # Devpost submission narrative, features, and technical details
│   ├── KIRO_USAGE_WRITEUP.md        # Technical writeup on Kiro spec-driven development
│   ├── SOCIAL_POST_DRAFT.md         # Social media announcement draft (#KiroweenHackathon26)
│   └── TESTING_INSTRUCTIONS.md      # Step-by-step judge testing instructions
├── tests/                           # Automated test suites executed via native Node.js test runner
│   ├── answerValidator.test.mjs     # Answer normalisation and alias deduction tests
│   └── mapData.test.mjs             # Map schema validation, coordinate bounds, and asset verification
├── index.html                       # HTML5 document shell with Cormorant & EB Garamond font links
├── package.json                     # Project manifest and scripts
├── tsconfig.json                    # TypeScript compiler configuration
└── vite.config.ts                   # Vite bundler configuration
```

## Important Directories & Conventions

### 1. `src/scenes/`
- Top-level views switched via `useGameStore((s) => s.currentScreen)` in `src/App.tsx`.
- Must contain an `index.ts` re-exporting the scene component.
- Transitions between scenes are wrapped in Framer Motion `<AnimatePresence mode="wait">`.

### 2. `src/data/maps/`
- Each fantasy codex is defined as an isolated file (`map_01.ts` to `map_06.ts`) implementing the `MapDef` interface.
- New maps must export a `MapDef` object and be registered in `src/data/index.ts`.

### 3. `src/components/ui/`
- Shared atomic components adhering to the brass, wood, parchment, and leather visual theme.
- Styling uses CSS custom properties defined in `src/styles/tokens.css` with dark academia color palettes.

### 4. `src/state/`
- `gameStore.ts`: Controls macro application state (`currentScreen`, `activeMapId`, `mapProgress`).
- `journalStore.ts`: Controls micro journal state (`chapters`, `fragments`, `archivistNotes`).
- Both stores use Zustand's `persist` middleware with unique storage keys to survive page reloads.

## Where New Features Should Be Implemented
- **New Maps & Lore**: Add a new definition file in `src/data/maps/` and register in `src/data/index.ts`. Place corresponding unlabelled map images in `public/maps/`.
- **New Sound Effects**: Programmatically synthesise new audio nodes in `src/lib/audio.ts` using Web Audio API nodes.
- **New Journal Tabs or Tools**: Expand `src/components/JournalOverlay/JournalOverlay.tsx`.
- **New HUD Actions**: Add controls in `src/scenes/MapScene/MapScene.tsx` alongside `SoundToggle` and `InstructionsButton`.
