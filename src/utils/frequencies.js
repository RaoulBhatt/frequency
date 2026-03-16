/**
 * FREQUENCY DEFINITIONS
 * Each frequency state controls the entire UI: colors, glow, background gradient.
 * Based on the UI/UE Master Overview spec.
 */

export const FREQUENCIES = {
  fluid: {
    id: 'fluid',
    label: 'Fluid',
    emoji: '🌊',
    desc: 'Flowing, open, ready for anything',
    colors: ['#0a4d6b', '#0e7490', '#06b6d4'],
    glow: '#06b6d4',
    bg: 'linear-gradient(135deg, #020c1b 0%, #0a2540 40%, #0e4d5c 100%)',
  },
  elevated: {
    id: 'elevated',
    label: 'Elevated',
    emoji: '✨',
    desc: 'High energy, electric, alive',
    colors: ['#6b21a8', '#a855f7', '#e879f9'],
    glow: '#c084fc',
    bg: 'linear-gradient(135deg, #0f0720 0%, #2e1065 40%, #4c1d95 100%)',
  },
  grounded: {
    id: 'grounded',
    label: 'Grounded',
    emoji: '🪨',
    desc: 'Steady, centered, present',
    colors: ['#78350f', '#b45309', '#f59e0b'],
    glow: '#f59e0b',
    bg: 'linear-gradient(135deg, #0c0a09 0%, #292524 40%, #44403c 100%)',
  },
  dreamlike: {
    id: 'dreamlike',
    label: 'Dreamlike',
    emoji: '🌙',
    desc: 'Soft, ethereal, drifting',
    colors: ['#581c87', '#7c3aed', '#c4b5fd'],
    glow: '#c4b5fd',
    bg: 'linear-gradient(135deg, #0f0326 0%, #1e1b4b 40%, #312e81 100%)',
  },
  focused: {
    id: 'focused',
    label: 'Focused',
    emoji: '🎯',
    desc: 'Intentional, locked in, sharp',
    colors: ['#064e3b', '#059669', '#34d399'],
    glow: '#34d399',
    bg: 'linear-gradient(135deg, #021a0f 0%, #052e16 40%, #064e3b 100%)',
  },
  social: {
    id: 'social',
    label: 'Social',
    emoji: '🔥',
    desc: 'Outgoing, magnetic, connective',
    colors: ['#9f1239', '#e11d48', '#fb7185'],
    glow: '#fb7185',
    bg: 'linear-gradient(135deg, #1a0006 0%, #4c0519 40%, #881337 100%)',
  },
};

export const FREQUENCY_KEYS = Object.keys(FREQUENCIES);

/**
 * Get a random frequency key
 */
export function getRandomFrequency() {
  return FREQUENCY_KEYS[Math.floor(Math.random() * FREQUENCY_KEYS.length)];
}
