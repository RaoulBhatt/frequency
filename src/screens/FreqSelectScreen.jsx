import React from 'react';
import useStore from '../store/useStore';
import { FREQUENCIES, FREQUENCY_KEYS } from '../utils/frequencies';
import { ParticleField } from '../components/Particle';
import Avatar from '../components/Avatar';
import FrequencyButton from '../components/FrequencyButton';
import GlassButton from '../components/GlassButton';

export default function FreqSelectScreen() {
  const { navigateTo, getCurrentFreq, frequency, setFrequency, profilePhoto } = useStore();
  const f = getCurrentFreq();

  return (
    <>
      <ParticleField freq={frequency} count={8} />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', padding: '60px 24px 40px' }}>
        {/* User photo */}
        {profilePhoto && (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20, animation: 'fadeInUp 0.6s ease both' }}>
            <Avatar photo={profilePhoto} name="You" freq={frequency} size={64} glowSize={20} />
          </div>
        )}

        <div style={{
          fontSize: 11, letterSpacing: 5, textTransform: 'uppercase',
          color: f.glow, opacity: 0.6, marginBottom: 16,
          animation: 'fadeInUp 0.6s ease 0.05s both',
          textAlign: profilePhoto ? 'center' : 'left',
        }}>
          your frequency
        </div>

        <div style={{
          fontSize: 32, fontWeight: 700, marginBottom: 8,
          animation: 'fadeInUp 0.6s ease 0.1s both',
          textAlign: profilePhoto ? 'center' : 'left',
        }}>
          {f.emoji} {f.label}
        </div>

        <div style={{
          fontSize: 15, color: '#94a3b8', marginBottom: 36,
          animation: 'fadeInUp 0.6s ease 0.2s both',
          textAlign: profilePhoto ? 'center' : 'left',
        }}>
          {f.desc}
        </div>

        <div style={{ fontSize: 12, color: '#64748b', marginBottom: 16, animation: 'fadeInUp 0.6s ease 0.3s both' }}>
          This feels right, or shift your vibe:
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 40 }}>
          {FREQUENCY_KEYS.map((key, i) => (
            <div key={key} style={{ animation: `fadeInUp 0.5s ease ${0.3 + i * 0.05}s both` }}>
              <FrequencyButton
                freqKey={key}
                active={key === frequency}
                onClick={() => setFrequency(key)}
              />
            </div>
          ))}
        </div>

        <div style={{ animation: 'fadeInUp 0.6s ease 0.7s both' }}>
          <GlassButton glow={f.glow} onClick={() => navigateTo('event')}>
            Enter the event →
          </GlassButton>
        </div>
      </div>
    </>
  );
}
