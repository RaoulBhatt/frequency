import React from 'react';
import useStore from '../store/useStore';
import { ParticleField } from '../components/Particle';
import GlassButton from '../components/GlassButton';

export default function OnboardScreen() {
  const { navigateTo, getCurrentFreq, frequency } = useStore();
  const f = getCurrentFreq();

  return (
    <>
      <ParticleField freq={frequency} count={8} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 11, letterSpacing: 6, textTransform: 'uppercase', color: f.glow, opacity: 0.6, marginBottom: 40, animation: 'fadeInUp 0.8s ease 0.1s both' }}>
          before we begin
        </div>
        <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 12, animation: 'fadeInUp 0.8s ease 0.2s both' }}>
          Welcome to Frequency
        </div>
        <div style={{ fontSize: 15, color: '#94a3b8', lineHeight: 1.6, marginBottom: 48, maxWidth: 300, animation: 'fadeInUp 0.8s ease 0.3s both' }}>
          We connect you with people who feel the same way you do, right now. No profiles. No swiping. Just frequency.
        </div>
        <div style={{ width: '100%', maxWidth: 300, animation: 'fadeInUp 0.8s ease 0.5s both' }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>
            Confirm you're 18 or older to continue
          </div>
          <GlassButton glow={f.glow} onClick={() => navigateTo('photo')}>
            I'm 18+ — Let's go
          </GlassButton>
        </div>
        <div style={{ fontSize: 11, color: '#334155', marginTop: 32, animation: 'fadeInUp 0.8s ease 0.7s both' }}>
          Your data expires when the event ends
        </div>
      </div>
    </>
  );
}
