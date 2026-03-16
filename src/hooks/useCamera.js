import { useState, useRef, useCallback } from 'react';

/**
 * useCamera — Custom hook for device camera access and photo capture.
 * Opens front-facing camera, captures square-cropped selfie photos.
 */
export function useCamera() {
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [captureFlash, setCaptureFlash] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const canvasRef = useRef(null);

  const startCamera = useCallback(async () => {
    setCameraError(null);
    setPhotoPreview(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 640 },
        },
        audio: false,
      });

      streamRef.current = stream;
      setCameraActive(true);

      // Attach stream after render cycle
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 100);
    } catch (err) {
      console.error('Camera error:', err);
      setCameraError(
        err.name === 'NotAllowedError'
          ? 'Camera access was denied. Please allow camera access and try again.'
          : err.name === 'NotFoundError'
          ? 'No camera found on this device.'
          : 'Could not access your camera. Please check permissions.'
      );
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    // Square crop from center
    const size = Math.min(video.videoWidth, video.videoHeight);
    const sx = (video.videoWidth - size) / 2;
    const sy = (video.videoHeight - size) / 2;

    canvas.width = 400;
    canvas.height = 400;

    const ctx = canvas.getContext('2d');
    // Mirror for selfie orientation
    ctx.translate(400, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, sx, sy, size, size, 0, 0, 400, 400);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

    // Flash effect
    setCaptureFlash(true);
    setTimeout(() => setCaptureFlash(false), 200);

    setPhotoPreview(dataUrl);
    stopCamera();
  }, [stopCamera]);

  const retake = useCallback(() => {
    setPhotoPreview(null);
    startCamera();
  }, [startCamera]);

  const clearPreview = useCallback(() => {
    setPhotoPreview(null);
  }, []);

  return {
    // Refs — attach these to DOM elements
    videoRef,
    canvasRef,

    // State
    cameraActive,
    cameraError,
    photoPreview,
    captureFlash,

    // Actions
    startCamera,
    stopCamera,
    capturePhoto,
    retake,
    clearPreview,
  };
}
