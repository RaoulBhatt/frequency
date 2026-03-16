import React from 'react';

/**
 * PulseOrb — Glowing energy cluster on the live map.
 * Represents groups of people with aligned frequencies.
 */
export default function PulseOrb({ x, y, size, color, delay = 0, opacity = 0.7 }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}66 0%, ${color}22 40%, transparent 70%)`,
        animation: `pulse ${3 + Math.random() * 2}s ease-in-out ${delay}s infinite`,
        opacity,
        transform: 'translate(-50%, -50%)',
        filter: `blur(${size > 60 ? 8 : 4}px)`,
        pointerEvents: 'none',
      }}
    />
  );
}
