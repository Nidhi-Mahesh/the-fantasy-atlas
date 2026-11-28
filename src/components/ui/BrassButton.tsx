import React from 'react';
import { motion } from 'framer-motion';

interface BrassButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}

export function BrassButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  ariaLabel,
  type = 'button',
}: BrassButtonProps) {
  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: { fontSize: '0.75rem', padding: '0.5rem 1.25rem', letterSpacing: '0.15em' },
    md: { fontSize: '0.875rem', padding: '0.875rem 2.5rem', letterSpacing: '0.18em' },
    lg: { fontSize: '1rem', padding: '1.125rem 3.5rem', letterSpacing: '0.2em' },
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      background: 'linear-gradient(180deg, rgba(212, 175, 55, 0.14) 0%, rgba(138, 109, 32, 0.08) 100%)',
      border: '1px solid #8a6d20',
      color: '#d4af37',
    },
    secondary: {
      background: 'linear-gradient(180deg, rgba(45, 74, 45, 0.3) 0%, rgba(29, 50, 29, 0.2) 100%)',
      border: '1px solid #2d4a2d',
      color: '#3d6642',
    },
    ghost: {
      background: 'transparent',
      border: '1px solid rgba(184, 150, 46, 0.3)',
      color: '#a08528',
    },
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={className}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98, y: 1 }}
      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        fontFamily: "'Cormorant Garamond', 'Times New Roman', serif",
        textTransform: 'uppercase',
        borderRadius: '2px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        position: 'relative',
        overflow: 'hidden',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
        ...sizeStyles[size],
        ...variantStyles[variant],
      }}
      onMouseEnter={(e) => {
        if (disabled) return;
        const el = e.currentTarget;
        if (variant === 'primary') {
          el.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.25), 0 0 60px rgba(212, 175, 55, 0.1)';
          el.style.borderColor = '#d4af37';
        }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = 'none';
        if (variant === 'primary') el.style.borderColor = '#8a6d20';
      }}
    >
      {children}
    </motion.button>
  );
}
