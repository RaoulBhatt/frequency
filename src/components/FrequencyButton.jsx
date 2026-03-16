import React from 'react';
import { FREQUENCIES } from '../utils/frequencies';

/**
 * FrequencyButton — Selectable frequency chip.
 */
export default function FrequencyButton({ freqKey, active, onClick, compact = false }) {
  const f = FREQUENCIES[freqKey];
  if (!f) return null;

  if (compact) {
    return (
      <button
        onClick={onClick}
        style={{
          padding: '8px 14px',
          borderRadius: 10,
          whiteSpace: 'nowrap',
          border: active ? `1px solid ${f.glow}` : `1px solid ${f.glow}22`,
          background: active ? `${f.glow}22` : 'transparent',
          color: active ? f.glow : '#64748b',
          fontSize: 12,
          cursor: 'pointer',
          fontFamily: 'inherit',
          transition: 'all 0.3s ease',
        }}
      >
        {f.emoji} {f.label}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      style={{
        padding: '16px 14px',
        borderRadius: 14,
        border: active ? `1.5px solid ${f.glow}` : `1px solid ${f.glow}22`,
        background: active ? `${f.glow}18` : `${f.glow}06`,
        color: active ? f.glow : '#94a3b8',
        fontSize: 14,
        fontWeight: active ? 600 : 400,
        cursor: 'pointer',
        transition: 'all 0.4s ease',
        backdropFilter: 'blur(8px)',
        textAlign: 'left',
        fontFamily: 'inherit',
        boxShadow: active ? `0 0 20px ${f.glow}22` : 'none',
      }}
    >
      <span style={{ marginRight: 8 }}>{f.emoji}</span>
      {f.label}
    </button>
  );
}
