import React from 'react';

interface ParchmentPanelProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: React.ElementType;
}

export function ParchmentPanel({
  children,
  className = '',
  style,
  as: Tag = 'div',
}: ParchmentPanelProps) {
  return (
    <Tag
      className={`fa-texture-parchment ${className}`}
      style={{
        borderRadius: '2px',
        padding: '1.5rem 2rem',
        border: '1px solid #c4ab6e',
        boxShadow:
          'inset 0 2px 8px rgba(0,0,0,0.15), 0 4px 24px rgba(0,0,0,0.5)',
        position: 'relative',
        color: '#3d2b1a',
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
