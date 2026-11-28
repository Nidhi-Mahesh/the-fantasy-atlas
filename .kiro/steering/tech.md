# Technical Steering: The Fantasy Atlas

## Technology Stack
- **Language**: TypeScript 7.0.2 (strictly typed, target ES2022)
- **Frontend Framework**: React 19.3.1 (function components, modern hooks)
- **State Management**: Zustand 5.1.0 with `persist` middleware for local storage rehydration
- **Animation Engine**: Framer Motion 14.14.0 (layout animations, 3D transforms, AnimatePresence)
- **Build System**: Vite 8.3.6 / 8.3.8 (instant HMR, ES modules bundling, asset processing)
- **Linter & Code Quality**: Oxlint 1.90.0 (high-performance Rust-based linter)
- **Testing Runner**: Node.js v26 native test runner (`node --test`, zero external dependencies)
- **Typography & Styling**:
  - `@fontsource/cormorant-garamond` (display, titles, Roman numerals)
  - `@fontsource/eb-garamond` (body text, journal narrative, notes)
  - Pure scoped CSS + inline dynamic styles with design tokens (`src/styles/tokens.css`, `src/styles/textures.css`)
- **Audio Synthesiser**: Web Audio API (`AudioContext`, gain nodes, oscillators, exponential ramp automation) with local storage mute persistence

## Runtime & Dependency Versions
- **Node.js**: v26.13.1 (or Node.js >= 20 LTS)
- **npm**: >= 10.x
- **Browsers**: Chrome 120+, Safari 17+, Firefox 120+, Edge 120+

## Development Commands
```bash
# Start local development server with Vite HMR
npm run dev

# Compile TypeScript and generate production bundle in dist/
npm run build

# Run Oxlint across all TypeScript and React source files
npm run lint

# Execute automated test suite using native Node.js runner
npm test

# Preview production build locally
npm run preview
```

## Architectural Constraints
1. **Zero External Backend / Database Dependencies**:
   - The application is a self-contained Single-Page Application (SPA) deployable to static hosts (GitHub Pages, Vercel, Netlify, Cloudflare Pages).
   - Game state (`gameStore`) and Journal entries (`journalStore`) serialize to browser `localStorage`.
2. **Audio Performance & Autoplay Policies**:
   - AudioContext is instantiated on-demand and resumed automatically upon first user interaction to comply with modern browser autoplay policies.
   - All sounds are synthesised programmatically via Web Audio API oscillators and gain envelopes, avoiding external CDN network latency.
3. **Map Cartography & Responsive Coordinate System**:
   - Map location markers are stored as percentage coordinates (`position: { x: number, y: number }` from 0 to 100) relative to the natural dimensions of the map image.
   - The Map Canvas employs CSS object-contain positioning with letterbox boundary calculations, ensuring pins track geographical features across all viewport dimensions.
4. **Answer Normalization Pipeline**:
   - Case-insensitive trimming.
   - Conversion of curly/smart quotes and apostrophes to straight equivalents.
   - Punctuation removal while preserving inner word structure.
   - Space collapse and matching against canonical titles, series titles, in-universe realm names, and common community aliases.

## Coding and Quality Conventions
- **Functional Components**: All React components are written as clean functional components with explicit TypeScript interfaces for props.
- **Strict Linting**: 0 warnings and 0 errors enforced via `npm run lint` (`oxlint`).
- **Accessible Motion**: All heavy motion and 3D transforms query `useReducedMotion()` to respect system accessibility preferences (`prefers-reduced-motion`).
- **Asset Integrity**: Public assets are versioned and stored in `public/` and `src/assets/` with explicit width/height constraints to prevent Cumulative Layout Shift (CLS).
