import type React from 'react';

interface OrnamentalDividerProps {
  style?: React.CSSProperties;
  width?: string;
}

export function OrnamentalDivider({ style, width = '100%' }: OrnamentalDividerProps) {
  return (
    <div
      role="separator"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        width,
        ...style,
      }}
    >
      <div style={{
        flex: 1,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #8a6d20, transparent)',
      }} />
      <span style={{
        color: '#b8962e',
        fontSize: '0.875rem',
        letterSpacing: '0.3em',
        fontFamily: "'Cormorant Garamond', serif",
      }}>✦</span>
      <div style={{
        flex: 1,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #8a6d20, transparent)',
      }} />
    </div>
  );
}
