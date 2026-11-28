import { useState } from 'react';

interface InstructionsButtonProps {
  onClick: () => void;
  style?: React.CSSProperties;
}

export function InstructionsButton({ onClick, style }: InstructionsButtonProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="View the Archivist's Instructions"
      title="The Archivist’s Mandate — How to Investigate"
      style={{
        background: hovered ? 'rgba(184, 150, 46, 0.15)' : 'none',
        border: `1px solid ${hovered ? '#d4af37' : 'rgba(184, 150, 46, 0.35)'}`,
        borderRadius: '2px',
        color: hovered ? '#fff1cc' : 'rgba(212, 175, 55, 0.85)',
        fontSize: '1rem',
        cursor: 'pointer',
        padding: '0.4rem 0.65rem',
        lineHeight: 1,
        transition: 'all 0.2s ease',
        boxShadow: hovered ? '0 0 10px rgba(212, 175, 55, 0.35)' : 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.35rem',
        ...style,
      }}
    >
      <span style={{ fontSize: '1.05rem', lineHeight: 1 }}>📜</span>
    </button>
  );
}
