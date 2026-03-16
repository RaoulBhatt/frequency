import React, { useState, useEffect, useRef } from 'react';
import useStore from '../store/useStore';
import { FREQUENCIES } from '../utils/frequencies';
import { MOCK_CHAT_MESSAGES } from '../utils/mockData';
import Avatar from '../components/Avatar';

export default function ChatScreen() {
  const {
    navigateTo, getCurrentFreq, frequency, profilePhoto,
    selectedConnection, messages, initMessages, addMessage,
  } = useStore();

  const f = getCurrentFreq();
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef(null);

  // Init messages on mount
  useEffect(() => {
    initMessages(MOCK_CHAT_MESSAGES);
  }, [initMessages]);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!selectedConnection) {
    navigateTo('map');
    return null;
  }

  const cf = FREQUENCIES[selectedConnection.freq] || FREQUENCIES.fluid;

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    addMessage({ from: 'me', text: chatInput.trim(), time: 'Now' });
    setChatInput('');
    // Simulate reply
    setTimeout(() => {
      addMessage({ from: 'them', text: 'yes! heading your way now 🎶', time: 'Now' });
    }, 2000);
  };

  return (
    <>
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 20, padding: '14px 20px',
        display: 'flex', alignItems: 'center', gap: 14,
        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${cf.glow}15`,
      }}>
        <button
          onClick={() => navigateTo('map')}
          style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: 20, cursor: 'pointer', padding: 0 }}
        >
          ←
        </button>
        <Avatar photo={selectedConnection.photo} name={selectedConnection.name} freq={selectedConnection.freq} size={32} glowSize={10} />
        <div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{selectedConnection.name}</div>
          <div style={{ fontSize: 11, color: cf.glow }}>{cf.label} · {selectedConnection.distance}</div>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 11, color: '#475569' }}>expires with event</div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, padding: '20px 16px',
        minHeight: 'calc(100vh - 130px)',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 8,
              justifyContent: m.from === 'me' ? 'flex-end' : 'flex-start',
            }}
          >
            {m.from === 'them' && (
              <Avatar
                photo={selectedConnection.photo}
                name={selectedConnection.name}
                freq={selectedConnection.freq}
                size={24}
                glowSize={6}
              />
            )}
            <div style={{
              maxWidth: '72%', padding: '12px 16px', borderRadius: 18,
              fontSize: 14, lineHeight: 1.5,
              background: m.from === 'me' ? `${f.glow}22` : 'rgba(255,255,255,0.06)',
              border: m.from === 'me' ? `1px solid ${f.glow}33` : '1px solid rgba(255,255,255,0.08)',
              color: m.from === 'me' ? '#e2e8f0' : '#cbd5e1',
              animation: `fadeInUp 0.3s ease ${i * 0.05}s both`,
            }}>
              {m.text}
              <div style={{ fontSize: 10, color: '#475569', marginTop: 4, textAlign: m.from === 'me' ? 'right' : 'left' }}>
                {m.time}
              </div>
            </div>
            {m.from === 'me' && profilePhoto && (
              <Avatar photo={profilePhoto} name="You" freq={frequency} size={24} glowSize={6} />
            )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div style={{
        position: 'sticky', bottom: 0, padding: '12px 16px',
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(20px)',
        borderTop: `1px solid ${f.glow}10`,
        display: 'flex', gap: 10,
      }}>
        <input
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Keep it light..."
          style={{
            flex: 1, padding: '12px 18px', borderRadius: 20,
            border: `1px solid ${f.glow}22`, background: `${f.glow}06`,
            color: '#e2e8f0', fontSize: 14, outline: 'none', fontFamily: 'inherit',
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            width: 44, height: 44, borderRadius: '50%',
            background: `${f.glow}22`, border: `1px solid ${f.glow}44`,
            color: f.glow, fontSize: 18, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          ↑
        </button>
      </div>
    </>
  );
}
