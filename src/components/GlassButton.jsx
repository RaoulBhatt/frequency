import React from 'react';

/**
 * GlassButton — Primary CTA with frequency-colored glass effect.
 */
export default function GlassButton({ children, onClick, glow, style = {} }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%',
        padding: '16px 24px',
        borderRadius: 16,
        border: `1px solid ${glow}44`,
        background: `${glow}15`,
        color: glow,
        fontSize: 15,
        fontWeight: 600,
        cursor: 'pointer',
        backdropFilter: 'blur(12px)',
        transition: 'all 0.3s ease',
        fontFamily: 'inherit',
        letterSpacing: 0.5,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
