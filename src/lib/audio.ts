/* ============================================================
   FANTASY ATLAS — AUDIO MANAGER
   Web Audio API based sound system with mute support.
   All sounds are synthesised or use CC0 clips via URL.
   ============================================================ */

let audioContext: AudioContext | null = null;
let masterGain: GainNode | null = null;
let isMuted = false;

function getContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
    masterGain = audioContext.createGain();
    masterGain.connect(audioContext.destination);
    masterGain.gain.value = isMuted ? 0 : 0.6;
  }
  return audioContext;
}

export function setMuted(muted: boolean): void {
  isMuted = muted;
  if (masterGain) {
    masterGain.gain.setTargetAtTime(
      muted ? 0 : 0.6,
      audioContext?.currentTime ?? 0,
      0.1
    );
  }
  // Persist to localStorage
  try {
    localStorage.setItem('fantasy-atlas-muted', String(muted));
  } catch { /* ignore */ }
}

export function getMuted(): boolean {
  // Rehydrate from localStorage on first call
  if (typeof window !== 'undefined' && !audioContext) {
    try {
      const stored = localStorage.getItem('fantasy-atlas-muted');
      if (stored !== null) isMuted = stored === 'true';
    } catch { /* ignore */ }
  }
  return isMuted;
}

/**
 * Synthesise an ancient arcane discovery click — played when selecting a clue pin on the map.
 * Features a tactile stone/parchment transient, a warm acoustic body, and a crystalline celestial chime.
 */
export function playClueClick(): void {
  try {
    const ctx = getContext();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const t = ctx.currentTime;

    // 1. Tactile relic click transient
    const clickGain = ctx.createGain();
    clickGain.connect(masterGain!);
    clickGain.gain.setValueAtTime(0, t);
    clickGain.gain.linearRampToValueAtTime(0.24, t + 0.003);
    clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    const clickOsc = ctx.createOscillator();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(1400, t);
    clickOsc.frequency.exponentialRampToValueAtTime(260, t + 0.045);
    clickOsc.connect(clickGain);
    clickOsc.start(t);
    clickOsc.stop(t + 0.05);

    // 2. Warm resonant acoustic body
    const bodyGain = ctx.createGain();
    bodyGain.connect(masterGain!);
    bodyGain.gain.setValueAtTime(0, t);
    bodyGain.gain.linearRampToValueAtTime(0.18, t + 0.01);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(240, t);
    bodyOsc.frequency.exponentialRampToValueAtTime(180, t + 0.4);
    bodyOsc.connect(bodyGain);
    bodyOsc.start(t);
    bodyOsc.stop(t + 0.4);

    // 3. Dual crystalline ethereal chimes (E6 & B6 harmony with shimmer)
    const chimeFreqs = [1318.5, 1975.5];
    chimeFreqs.forEach((freq, idx) => {
      const chimeGain = ctx.createGain();
      chimeGain.connect(masterGain!);
      const startTime = t + idx * 0.02;
      chimeGain.gain.setValueAtTime(0, startTime);
      chimeGain.gain.linearRampToValueAtTime(0.15 / (idx + 1), startTime + 0.008);
      chimeGain.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.9);

      const chimeOsc = ctx.createOscillator();
      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(freq, startTime);
      chimeOsc.connect(chimeGain);
      chimeOsc.start(startTime);
      chimeOsc.stop(startTime + 0.9);
    });
  } catch {
    // Audio not available — silent degradation
  }
}

/**
 * Synthesise the quill inscription & magical binding chord — played when a clue is inscribed into the journal.
 * Features an organic parchment/quill scratch texture followed by an ascending celestial chord progression
 * (A5 -> C#6 -> E6 -> A6) and a deep resonant archival ledger thud.
 */
export function playSendToJournal(): void {
  try {
    const ctx = getContext();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const t = ctx.currentTime;

    // 1. Tactile ink-quill scratch on parchment (noise burst shaped through bandpass filter)
    const bufferSize = Math.floor(ctx.sampleRate * 0.12);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(3200, t);
    noiseFilter.frequency.linearRampToValueAtTime(2400, t + 0.1);
    noiseFilter.Q.value = 3.0;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0, t);
    noiseGain.gain.linearRampToValueAtTime(0.16, t + 0.015);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain!);

    whiteNoise.start(t);
    whiteNoise.stop(t + 0.12);

    // 2. Deep Archival Ledger Resonance (leather-bound book thud)
    const thudGain = ctx.createGain();
    thudGain.connect(masterGain!);
    thudGain.gain.setValueAtTime(0, t + 0.04);
    thudGain.gain.linearRampToValueAtTime(0.22, t + 0.05);
    thudGain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);

    const thudOsc = ctx.createOscillator();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(140, t + 0.04);
    thudOsc.frequency.exponentialRampToValueAtTime(65, t + 0.45);
    thudOsc.connect(thudGain);
    thudOsc.start(t + 0.04);
    thudOsc.stop(t + 0.5);

    // 3. Ascending Celestial Inscription Arpeggio (A Major Triad: A5 -> C#6 -> E6 -> A6)
    const arpeggio = [
      { freq: 880.0, delay: 0.03, duration: 1.1, vol: 0.16 },   // A5
      { freq: 1108.73, delay: 0.09, duration: 1.2, vol: 0.15 }, // C#6
      { freq: 1318.51, delay: 0.15, duration: 1.3, vol: 0.14 }, // E6
      { freq: 1760.0, delay: 0.22, duration: 1.8, vol: 0.16 },  // A6 (sustained pinnacle)
    ];

    arpeggio.forEach(({ freq, delay, duration, vol }) => {
      const noteTime = t + delay;
      const noteGain = ctx.createGain();
      noteGain.connect(masterGain!);
      noteGain.gain.setValueAtTime(0, noteTime);
      noteGain.gain.linearRampToValueAtTime(vol, noteTime + 0.015);
      noteGain.gain.exponentialRampToValueAtTime(0.0005, noteTime + duration);

      // Fundamental Bell Tone
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteTime);
      osc.connect(noteGain);
      osc.start(noteTime);
      osc.stop(noteTime + duration);

      // Warm shimmering second harmonic for bell overtone richness
      const overtoneGain = ctx.createGain();
      overtoneGain.connect(masterGain!);
      overtoneGain.gain.setValueAtTime(0, noteTime);
      overtoneGain.gain.linearRampToValueAtTime(vol * 0.3, noteTime + 0.01);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0005, noteTime + duration * 0.6);

      const overtoneOsc = ctx.createOscillator();
      overtoneOsc.type = 'sine';
      overtoneOsc.frequency.setValueAtTime(freq * 2, noteTime);
      overtoneOsc.connect(overtoneGain);
      overtoneOsc.start(noteTime);
      overtoneOsc.stop(noteTime + duration * 0.6);
    });
  } catch {
    // Audio not available — silent degradation
  }
}

/**
 * Soft chime alias for backwards compatibility.
 */
export function playSoftChime(): void {
  playClueClick();
}

/**
 * Synthesise an antique leather tome opening — unclasps brass lock and flutters parchment leaves.
 */
export function playBookOpen(): void {
  try {
    const ctx = getContext();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const t = ctx.currentTime;

    // 1. Brass lock clasp click
    const claspGain = ctx.createGain();
    claspGain.connect(masterGain!);
    claspGain.gain.setValueAtTime(0, t);
    claspGain.gain.linearRampToValueAtTime(0.25, t + 0.004);
    claspGain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    const claspOsc = ctx.createOscillator();
    claspOsc.type = 'triangle';
    claspOsc.frequency.setValueAtTime(1650, t);
    claspOsc.frequency.exponentialRampToValueAtTime(320, t + 0.05);
    claspOsc.connect(claspGain);
    claspOsc.start(t);
    claspOsc.stop(t + 0.06);

    // 2. Heavy leather cover displacement & deep spine creak
    const spineGain = ctx.createGain();
    spineGain.connect(masterGain!);
    spineGain.gain.setValueAtTime(0, t + 0.03);
    spineGain.gain.linearRampToValueAtTime(0.2, t + 0.08);
    spineGain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

    const spineOsc = ctx.createOscillator();
    spineOsc.type = 'sine';
    spineOsc.frequency.setValueAtTime(170, t + 0.03);
    spineOsc.frequency.exponentialRampToValueAtTime(75, t + 0.45);
    spineOsc.connect(spineGain);
    spineOsc.start(t + 0.03);
    spineOsc.stop(t + 0.45);

    // 3. Crisp parchment leaves rustle / page flutter
    const bufferSize = Math.floor(ctx.sampleRate * 0.28);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const pageNoise = ctx.createBufferSource();
    pageNoise.buffer = noiseBuffer;

    const pageFilter = ctx.createBiquadFilter();
    pageFilter.type = 'bandpass';
    pageFilter.frequency.setValueAtTime(1400, t + 0.08);
    pageFilter.frequency.linearRampToValueAtTime(2800, t + 0.22);
    pageFilter.Q.value = 1.8;

    const pageGain = ctx.createGain();
    pageGain.gain.setValueAtTime(0, t + 0.08);
    pageGain.gain.linearRampToValueAtTime(0.14, t + 0.14);
    pageGain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);

    pageNoise.connect(pageFilter);
    pageFilter.connect(pageGain);
    pageGain.connect(masterGain!);

    pageNoise.start(t + 0.08);
    pageNoise.stop(t + 0.3);

    // 4. Subtle resonant chime as knowledge unlocks
    const bellGain = ctx.createGain();
    bellGain.connect(masterGain!);
    bellGain.gain.setValueAtTime(0, t + 0.15);
    bellGain.gain.linearRampToValueAtTime(0.12, t + 0.18);
    bellGain.gain.exponentialRampToValueAtTime(0.0005, t + 1.2);

    const bellOsc = ctx.createOscillator();
    bellOsc.type = 'sine';
    bellOsc.frequency.setValueAtTime(1046.5, t + 0.15); // C6
    bellOsc.connect(bellGain);
    bellOsc.start(t + 0.15);
    bellOsc.stop(t + 1.2);
  } catch {
    // Silent
  }
}

/**
 * Synthesise a crisp wax seal break / parchment ribbon snap.
 */
export function playSealBreak(): void {
  try {
    const ctx = getContext();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const t = ctx.currentTime;

    // Crisp high-frequency snap
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.12);

    gain.connect(masterGain!);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.35, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

    osc.start(t);
    osc.stop(t + 0.18);

    // Subtle resonance chime
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(1174.66, t + 0.04); // D6
    chimeGain.connect(masterGain!);
    chimeGain.gain.setValueAtTime(0, t + 0.04);
    chimeGain.gain.linearRampToValueAtTime(0.2, t + 0.06);
    chimeGain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);

    chime.start(t + 0.04);
    chime.stop(t + 1.2);
  } catch {
    // Silent
  }
}

/**
 * Synthesise a low resonant tone — used when the scroll unfurls.
 */
export function playScrollOpen(): void {
  try {
    const ctx = getContext();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const gain = ctx.createGain();
    gain.connect(masterGain!);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);

    for (const freq of [110, 165, 220]) {
      const osc = ctx.createOscillator();
      osc.connect(gain);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 2.5);
    }
  } catch {
    // Silent
  }
}

/**
 * Warm restoration chord — played when a map is successfully identified.
 */
export function playRestoration(): void {
  try {
    const ctx = getContext();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const freqs = [261.63, 329.63, 392.0, 523.25]; // C4 E4 G4 C5

    freqs.forEach((freq, i) => {
      const gain = ctx.createGain();
      gain.connect(masterGain!);
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.1);
      gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + i * 0.1 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);

      const osc = ctx.createOscillator();
      osc.connect(gain);
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.start(ctx.currentTime + i * 0.1);
      osc.stop(ctx.currentTime + 3);
    });
  } catch {
    // Silent
  }
}

/** Call this on first user gesture to unlock Web Audio. */
export function resumeAudioContext(): void {
  try {
    if (audioContext?.state === 'suspended') {
      audioContext.resume().catch(() => {});
    }
  } catch {
    // Silent
  }
}
