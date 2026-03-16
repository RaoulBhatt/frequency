import React from 'react';
import { FREQUENCIES } from '../utils/frequencies';

/**
 * Avatar — Displays user photo with frequency glow border,
 * or falls back to gradient + initial.
 */
export default function Avatar({ photo, name, freq, size = 36, glowSize = 12 }) {
  const f = FREQUENCIES[freq] || FREQUENCIES.fluid;

  if (photo) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          overflow: 'hidden',
          flexShrink: 0,
          border: `2px solid ${f.glow}66`,
          boxShadow: `0 0 ${glowSize}px ${f.glow}33`,
        }}
      >
        <img
          src={photo}
          alt={name || 'User'}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        background: `linear-gradient(135deg, ${f.colors[0]}, ${f.colors[2]})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.4,
        fontWeight: 600,
        color: '#fff',
        boxShadow: `0 0 ${glowSize}px ${f.glow}33`,
      }}
    >
      {name ? name[0].toUpperCase() : f.emoji}
    </div>
  );
}
