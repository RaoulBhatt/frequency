import React from 'react';
import { FREQUENCIES } from '../utils/frequencies';

/**
 * Particle — Floating ambient particle that drifts upward.
 * Adds atmosphere to screens.
 */
export default function Particle({ freq }) {
  const f = FREQUENCIES[freq] || FREQUENCIES.fluid;
  const duration = 8 + Math.random() * 12;
  const delay = Math.random() * 10;
  const left = Math.random() * 100;

  return (
    <div
      style={{
        position: 'fixed',
        borderRadius: '50%',
        pointerEvents: 'none',
        width: 4,
        height: 4,
        background: f.glow,
        opacity: 0.3,
        filter: 'blur(1px)',
        animation: `floatUp ${duration}s linear infinite`,
        left: `${left}%`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

/**
 * ParticleField — Renders multiple particles.
 */
export function ParticleField({ freq, count = 8 }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Particle key={i} freq={freq} />
      ))}
    </>
  );
}
