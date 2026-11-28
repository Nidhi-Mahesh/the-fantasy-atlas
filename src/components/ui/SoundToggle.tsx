import { useState } from 'react';
import { getMuted, setMuted } from '../../lib/audio';

interface SoundToggleProps {
  style?: React.CSSProperties;
}

export function SoundToggle({ style }: SoundToggleProps) {
  const [muted, setMutedState] = useState(() => getMuted());

  const toggle = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={muted ? 'Unmute sound' : 'Mute sound'}
      title={muted ? 'Sound off — click to enable' : 'Sound on — click to mute'}
      style={{
        background: 'none',
        border: '1px solid rgba(184, 150, 46, 0.25)',
        borderRadius: '2px',
        color: muted ? 'rgba(184, 150, 46, 0.35)' : 'rgba(184, 150, 46, 0.7)',
        fontSize: '1rem',
        cursor: 'pointer',
        padding: '0.4rem 0.6rem',
        lineHeight: 1,
        transition: 'color 0.2s, border-color 0.2s',
        ...style,
      }}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  );
}
