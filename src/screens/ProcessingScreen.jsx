import React from 'react';
import useStore from '../store/useStore';

export default function ProcessingScreen() {
  const { getCurrentFreq, profilePhoto } = useStore();
  const f = getCurrentFreq();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 40, textAlign: 'center' }}>
      <div style={{
        width: 120, height: 120, borderRadius: '50%',
        background: `radial-gradient(circle, ${f.glow}44, transparent)`,
        animation: 'pulse 1.5s ease-in-out infinite',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 40,
      }}>
        {profilePhoto ? (
          <div style={{
            width: 60, height: 60, borderRadius: '50%', overflow: 'hidden',
            border: `2px solid ${f.glow}66`,
            animation: 'pulse 1s ease-in-out infinite 0.3s',
          }}>
            <img src={profilePhoto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ) : (
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: `radial-gradient(circle, ${f.glow}66, ${f.colors[0]}44)`,
            animation: 'pulse 1s ease-in-out infinite 0.3s',
          }} />
        )}
      </div>
      <div style={{ fontSize: 14, color: '#94a3b8', letterSpacing: 3, textTransform: 'uppercase', animation: 'fadeInUp 0.6s ease both' }}>
        finding your frequency...
      </div>
    </div>
  );
}
