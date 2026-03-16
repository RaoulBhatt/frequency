import React, { useEffect } from 'react';
import useStore from '../store/useStore';
import { useCamera } from '../hooks/useCamera';
import { ParticleField } from '../components/Particle';

export default function PhotoScreen() {
  const { navigateTo, getCurrentFreq, frequency, setProfilePhoto } = useStore();
  const f = getCurrentFreq();

  const {
    videoRef, canvasRef,
    cameraActive, cameraError, photoPreview, captureFlash,
    startCamera, stopCamera, capturePhoto, retake,
  } = useCamera();

  // Start camera on mount
  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  const handleConfirm = () => {
    setProfilePhoto(photoPreview);
    navigateTo('intake');
  };

  const handleSkip = () => {
    navigateTo('intake');
  };

  return (
    <>
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <ParticleField freq={frequency} count={6} />

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', padding: '50px 28px 40px' }}>
        <div style={{ fontSize: 11, letterSpacing: 5, textTransform: 'uppercase', color: f.glow, opacity: 0.6, marginBottom: 16, animation: 'fadeInUp 0.6s ease both' }}>
          one quick thing
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, marginBottom: 8, animation: 'fadeInUp 0.6s ease 0.1s both', textAlign: 'center' }}>
          Show your face
        </div>
        <div style={{ fontSize: 14, color: '#94a3b8', marginBottom: 32, animation: 'fadeInUp 0.6s ease 0.15s both', textAlign: 'center', maxWidth: 280, lineHeight: 1.5 }}>
          Snap a quick photo so people can recognize you when your frequencies align
        </div>

        {/* Viewfinder */}
        <div style={{
          position: 'relative', width: 260, height: 260, borderRadius: '50%',
          overflow: 'hidden', marginBottom: 32,
          border: `3px solid ${f.glow}44`,
          boxShadow: `0 0 40px ${f.glow}22, 0 0 80px ${f.glow}11, inset 0 0 30px rgba(0,0,0,0.3)`,
          animation: 'fadeInUp 0.6s ease 0.2s both',
          background: '#0a0a0f',
        }}>
          {captureFlash && (
            <div style={{
              position: 'absolute', inset: 0, background: 'white', zIndex: 10,
              animation: 'flashFade 0.3s ease both', borderRadius: '50%',
            }} />
          )}

          {cameraActive && !photoPreview && (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
            />
          )}

          {photoPreview && (
            <img src={photoPreview} alt="Your photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          )}

          {!cameraActive && !photoPreview && !cameraError && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
              <div style={{
                width: 50, height: 50, borderRadius: '50%',
                border: `2px solid ${f.glow}44`, borderTopColor: f.glow,
                animation: 'spin 1s linear infinite',
              }} />
            </div>
          )}

          {cameraActive && !photoPreview && (
            <>
              <div style={{
                position: 'absolute', inset: -4, borderRadius: '50%',
                border: '2px solid transparent', borderTopColor: f.glow,
                animation: 'spin 3s linear infinite', pointerEvents: 'none',
              }} />
              <svg style={{ position: 'absolute', top: 16, left: 16, opacity: 0.5 }} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={f.glow} strokeWidth="2">
                <path d="M4 8V4h4M20 8V4h-4" />
              </svg>
              <svg style={{ position: 'absolute', bottom: 16, right: 16, opacity: 0.5 }} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={f.glow} strokeWidth="2">
                <path d="M20 16v4h-4M4 16v4h4" />
              </svg>
            </>
          )}
        </div>

        {/* Error */}
        {cameraError && (
          <div style={{
            padding: '14px 20px', borderRadius: 14, marginBottom: 20,
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
            color: '#fca5a5', fontSize: 13, textAlign: 'center', maxWidth: 300,
            animation: 'fadeInUp 0.4s ease both', lineHeight: 1.5,
          }}>
            {cameraError}
            <div style={{ marginTop: 12 }}>
              <button onClick={startCamera} style={{
                padding: '8px 20px', borderRadius: 10, border: `1px solid ${f.glow}44`,
                background: `${f.glow}15`, color: f.glow,
                fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
              }}>
                Try again
              </button>
            </div>
          </div>
        )}

        {/* Capture button */}
        {cameraActive && !photoPreview && (
          <div style={{ animation: 'fadeInUp 0.5s ease 0.3s both' }}>
            <button
              onClick={capturePhoto}
              style={{
                width: 72, height: 72, borderRadius: '50%', cursor: 'pointer',
                background: 'transparent', border: `3px solid ${f.glow}`,
                boxShadow: `0 0 20px ${f.glow}33`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s ease', marginBottom: 24,
              }}
            >
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: `radial-gradient(circle, ${f.glow}, ${f.colors[0]})`,
              }} />
            </button>
          </div>
        )}

        {/* Preview actions */}
        {photoPreview && (
          <div style={{ display: 'flex', gap: 14, animation: 'fadeInUp 0.4s ease both' }}>
            <button onClick={retake} style={{
              padding: '14px 28px', borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)',
              color: '#94a3b8', fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
            }}>
              Retake
            </button>
            <button onClick={handleConfirm} style={{
              padding: '14px 32px', borderRadius: 14,
              border: `1px solid ${f.glow}66`, background: `${f.glow}20`,
              color: f.glow, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: `0 0 20px ${f.glow}22`,
            }}>
              Looks good ✓
            </button>
          </div>
        )}

        {/* Skip */}
        {!photoPreview && (
          <button onClick={handleSkip} style={{
            background: 'none', border: 'none', color: '#475569',
            fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
            marginTop: cameraError ? 8 : 16, padding: '8px 16px',
            animation: 'fadeInUp 0.6s ease 0.6s both',
          }}>
            Skip for now
          </button>
        )}

        <div style={{ fontSize: 11, color: '#334155', marginTop: 'auto', paddingTop: 24, textAlign: 'center', animation: 'fadeInUp 0.6s ease 0.7s both' }}>
          Your photo is only visible to mutual connections
        </div>
      </div>
    </>
  );
}
