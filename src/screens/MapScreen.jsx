import React, { useEffect } from 'react';
import useStore from '../store/useStore';
import { FREQUENCIES, FREQUENCY_KEYS } from '../utils/frequencies';
import { MOCK_CONNECTIONS, MOCK_EVENT } from '../utils/mockData';
import PulseOrb from '../components/PulseOrb';
import Avatar from '../components/Avatar';
import FrequencyButton from '../components/FrequencyButton';

export default function MapScreen() {
  const {
    navigateTo, getCurrentFreq, frequency, setFrequency, profilePhoto,
    freqSelectorOpen, toggleFreqSelector, closeFreqSelector,
    setSelectedConnection, nudge, setNudge, clearNudge,
  } = useStore();
  const f = getCurrentFreq();

  // Nudge system — fires once after 6 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setNudge('Someone nearby feels aligned with your frequency...');
      setTimeout(() => clearNudge(), 5000);
    }, 6000);
    return () => clearTimeout(timer);
  }, [setNudge, clearNudge]);

  const handleConnectionClick = (conn) => {
    setSelectedConnection(conn);
    navigateTo('chat');
  };

  const presenceDots = [
    { x: 32, y: 33 }, { x: 67, y: 52 }, { x: 22, y: 68 },
    { x: 78, y: 28 }, { x: 55, y: 72 }, { x: 40, y: 20 }, { x: 85, y: 60 },
  ];

  return (
    <>
      {/* Session overlay bar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 20, padding: '14px 20px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${f.glow}15`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {profilePhoto ? (
            <Avatar photo={profilePhoto} name="You" freq={frequency} size={26} glowSize={6} />
          ) : (
            <div style={{
              width: 8, height: 8, borderRadius: '50%', background: f.glow,
              boxShadow: `0 0 8px ${f.glow}`, animation: 'pulse 2s ease-in-out infinite',
            }} />
          )}
          <span style={{ fontSize: 13, fontWeight: 600, color: f.glow }}>{f.label}</span>
        </div>
        <div style={{ fontSize: 12, color: '#64748b' }}>
          {MOCK_EVENT.attendees.toLocaleString()} here now
        </div>
        <button
          onClick={toggleFreqSelector}
          style={{
            padding: '6px 14px', borderRadius: 12, border: `1px solid ${f.glow}33`,
            background: `${f.glow}11`, color: f.glow,
            fontSize: 11, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: 1,
          }}
        >
          SHIFT
        </button>
      </div>

      {/* Frequency quick-switcher */}
      {freqSelectorOpen && (
        <div style={{
          position: 'sticky', top: 50, zIndex: 19, padding: '12px 16px',
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(20px)',
          display: 'flex', gap: 8, overflowX: 'auto',
          borderBottom: `1px solid ${f.glow}10`,
        }}>
          {FREQUENCY_KEYS.map((key) => (
            <FrequencyButton
              key={key}
              freqKey={key}
              active={key === frequency}
              compact
              onClick={() => { setFrequency(key); closeFreqSelector(); }}
            />
          ))}
        </div>
      )}

      {/* Nudge notification */}
      {nudge && (
        <div style={{
          position: 'fixed', top: 70, left: '50%', transform: 'translateX(-50%)',
          zIndex: 30, padding: '14px 24px', borderRadius: 16,
          background: `${f.glow}15`, border: `1px solid ${f.glow}33`,
          backdropFilter: 'blur(20px)', fontSize: 13, color: f.glow,
          animation: 'fadeInUp 0.5s ease both', maxWidth: 340, textAlign: 'center',
        }}>
          {nudge}
        </div>
      )}

      {/* Map area */}
      <div style={{ position: 'relative', height: 380, overflow: 'hidden', borderBottom: `1px solid ${f.glow}10` }}>
        {/* Energy clusters */}
        <PulseOrb x={30} y={35} size={100} color={f.glow} delay={0} />
        <PulseOrb x={65} y={55} size={140} color={f.colors[1]} delay={0.5} />
        <PulseOrb x={50} y={25} size={70} color={f.colors[2]} delay={1} />
        <PulseOrb x={20} y={70} size={90} color={f.glow} delay={1.5} opacity={0.5} />
        <PulseOrb x={80} y={30} size={60} color={f.colors[0]} delay={2} opacity={0.4} />
        <PulseOrb x={45} y={75} size={110} color={f.colors[1]} delay={0.8} opacity={0.5} />

        {/* You indicator */}
        <div style={{ position: 'absolute', left: '48%', top: '45%', transform: 'translate(-50%, -50%)', zIndex: 10 }}>
          {profilePhoto ? (
            <div style={{ position: 'relative' }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%', overflow: 'hidden',
                border: `2px solid ${f.glow}`,
                boxShadow: `0 0 20px ${f.glow}, 0 0 40px ${f.glow}66`,
                animation: 'pulse 2s ease-in-out infinite',
              }}>
                <img src={profilePhoto} alt="You" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)', fontSize: 10, color: f.glow, whiteSpace: 'nowrap', fontWeight: 600 }}>you</div>
            </div>
          ) : (
            <div style={{ position: 'relative' }}>
              <div style={{
                width: 16, height: 16, borderRadius: '50%', background: f.glow,
                boxShadow: `0 0 20px ${f.glow}, 0 0 40px ${f.glow}66`,
                animation: 'pulse 2s ease-in-out infinite',
              }} />
              <div style={{ position: 'absolute', top: -24, left: '50%', transform: 'translateX(-50%)', fontSize: 10, color: f.glow, whiteSpace: 'nowrap', fontWeight: 600 }}>you</div>
            </div>
          )}
        </div>

        {/* Presence dots */}
        {presenceDots.map((p, i) => (
          <div key={i} style={{
            position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
            width: 6, height: 6, borderRadius: '50%',
            background: `${f.glow}88`,
            boxShadow: `0 0 8px ${f.glow}44`,
            animation: `pulse ${2 + i * 0.3}s ease-in-out ${i * 0.2}s infinite`,
          }} />
        ))}

        <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', fontSize: 11, color: '#475569', letterSpacing: 2 }}>
          ENERGY CLUSTERS NEARBY
        </div>
      </div>

      {/* Connections list */}
      <div style={{ padding: '20px 16px' }}>
        <div style={{ fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: '#64748b', marginBottom: 16 }}>
          feels aligned right now
        </div>

        {MOCK_CONNECTIONS.map((c, i) => {
          const cf = FREQUENCIES[c.freq];
          return (
            <div
              key={c.id}
              onClick={() => handleConnectionClick(c)}
              style={{
                padding: '16px 18px', borderRadius: 16, marginBottom: 10,
                background: `${cf.glow}06`, border: `1px solid ${cf.glow}12`,
                cursor: 'pointer', transition: 'all 0.3s ease',
                animation: `fadeInUp 0.5s ease ${i * 0.06}s both`,
                backdropFilter: 'blur(8px)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = `${cf.glow}14`; e.currentTarget.style.borderColor = `${cf.glow}33`; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = `${cf.glow}06`; e.currentTarget.style.borderColor = `${cf.glow}12`; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: c.msg ? 8 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar photo={c.photo} name={c.name} freq={c.freq} size={36} glowSize={12} />
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>{c.distance} · {cf.label}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13, color: cf.glow, fontWeight: 600 }}>{c.match}%</div>
              </div>
              {c.msg && <div style={{ fontSize: 13, color: '#94a3b8', paddingLeft: 46 }}>{c.msg}</div>}
            </div>
          );
        })}
      </div>

      {/* Bottom nav */}
      <div style={{
        position: 'sticky', bottom: 0, padding: '12px 24px',
        display: 'flex', justifyContent: 'space-around',
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(20px)',
        borderTop: `1px solid ${f.glow}10`,
      }}>
        {[
          { label: 'Map', icon: '◉', active: true, onClick: () => {} },
          { label: 'Connections', icon: '◎', active: false, onClick: () => {} },
          { label: 'Hide', icon: '◌', active: false, onClick: () => navigateTo('splash') },
        ].map((n) => (
          <button
            key={n.label}
            onClick={n.onClick}
            style={{
              background: 'none', border: 'none',
              color: n.active ? f.glow : '#475569',
              fontSize: 11, cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            }}
          >
            <span style={{ fontSize: 20 }}>{n.icon}</span>
            {n.label}
          </button>
        ))}
      </div>
    </>
  );
}
