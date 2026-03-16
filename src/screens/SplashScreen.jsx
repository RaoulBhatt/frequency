import React from 'react';
import useStore from '../store/useStore';
import { ParticleField } from '../components/Particle';

export default function SplashScreen() {
  const { navigateTo, getCurrentFreq, frequency } = useStore();
  const f = getCurrentFreq();

  return (
    <>
      <ParticleField freq={frequency} count={12} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 13, letterSpacing: 8, textTransform: 'uppercase', color: f.glow, opacity: 0.7, marginBottom: 24, animation: 'fadeInUp 1s ease 0.2s both' }}>
          find your
        </div>
        <div style={{
          fontSize: 56, fontWeight: 800, letterSpacing: -2,
          background: `linear-gradient(135deg, ${f.colors[1]}, ${f.glow})`,
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          filter: `drop-shadow(0 0 30px ${f.glow}44)`,
          animation: 'fadeInUp 1s ease 0.4s both', marginBottom: 8,
        }}>
          FREQ
        </div>
        <div style={{ fontSize: 14, color: '#94a3b8', letterSpacing: 3, textTransform: 'uppercase', animation: 'fadeInUp 1s ease 0.6s both', marginBottom: 60 }}>
          real-time social discovery
        </div>
        <div
          onClick={() => navigateTo('onboard')}
          style={{
            width: 80, height: 80, borderRadius: '50%',
            background: `radial-gradient(circle, ${f.glow}33, transparent)`,
            border: `1px solid ${f.glow}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', animation: 'pulse 3s ease-in-out infinite, fadeInUp 1s ease 0.8s both',
            backdropFilter: 'blur(20px)',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={f.glow} strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
        <div style={{ position: 'absolute', bottom: 40, fontSize: 11, color: '#475569', letterSpacing: 2, animation: 'fadeInUp 1s ease 1s both' }}>
          TAP TO ENTER
        </div>
      </div>
    </>
  );
}
