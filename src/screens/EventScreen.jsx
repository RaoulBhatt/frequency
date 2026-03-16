import React from 'react';
import useStore from '../store/useStore';
import { ParticleField } from '../components/Particle';
import Avatar from '../components/Avatar';
import GlassButton from '../components/GlassButton';
import { MOCK_EVENT } from '../utils/mockData';

export default function EventScreen() {
  const { navigateTo, getCurrentFreq, frequency, profilePhoto } = useStore();
  const f = getCurrentFreq();

  return (
    <>
      <ParticleField freq={frequency} count={6} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 40, textAlign: 'center' }}>
        <div style={{
          width: '100%', maxWidth: 340, borderRadius: 24, padding: '36px 28px',
          background: `linear-gradient(135deg, ${f.glow}08, ${f.glow}04)`,
          border: `1px solid ${f.glow}18`, backdropFilter: 'blur(24px)',
          animation: 'fadeInUp 0.6s ease both',
        }}>
          <div style={{ fontSize: 11, letterSpacing: 5, textTransform: 'uppercase', color: f.glow, opacity: 0.6, marginBottom: 20 }}>
            live now
          </div>

          {profilePhoto && (
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <Avatar photo={profilePhoto} name="You" freq={frequency} size={56} glowSize={16} />
            </div>
          )}

          <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>{MOCK_EVENT.name}</div>
          <div style={{ fontSize: 14, color: '#64748b', marginBottom: 24 }}>
            {MOCK_EVENT.location} · {MOCK_EVENT.attendees.toLocaleString()} people connected
          </div>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 16px', borderRadius: 20,
            background: `${f.glow}12`, border: `1px solid ${f.glow}22`,
            fontSize: 13, color: f.glow, marginBottom: 28,
          }}>
            {f.emoji} Your frequency: {f.label}
          </div>

          <div style={{ marginBottom: 8 }}>
            <GlassButton glow={f.glow} onClick={() => navigateTo('map')}>
              Drop into the map
            </GlassButton>
          </div>

          <div style={{ fontSize: 12, color: '#475569', marginTop: 12 }}>
            Your session data expires when you leave
          </div>
        </div>
      </div>
    </>
  );
}
