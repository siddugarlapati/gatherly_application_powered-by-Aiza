import { useState, useRef, useCallback, useEffect } from 'react';

export const useMediaStream = (autoStart = false) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  // Initialize media stream on mount (only if autoStart is true)
  useEffect(() => {
    if (!autoStart) return;

    const initializeMedia = async () => {
      if (streamRef.current || isInitializing) return;
      
      setIsInitializing(true);
      try {
        console.log('Requesting camera and microphone access...');
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
        
        console.log('Media access granted!');
        streamRef.current = mediaStream;
        setStream(mediaStream);
        setIsVideoOn(true);
        setIsMuted(false);
        setError(null);
      } catch (err: any) {
        console.error('Error accessing media devices:', err);
        // Don't show error - user can manually enable camera/mic
        console.log('Media access not available. User can enable manually.');
      } finally {
        setIsInitializing(false);
      }
    };

    initializeMedia();

    return () => {
      // Cleanup on unmount
      if (streamRef.current) {
        console.log('Cleaning up media stream...');
        streamRef.current.getTracks().forEach(track => {
          track.stop();
          console.log(`Stopped ${track.kind} track`);
        });
        streamRef.current = null;
      }
    };
  }, [autoStart]);

  const initializeMediaIfNeeded = useCallback(async () => {
    if (streamRef.current) return true;

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });

      streamRef.current = mediaStream;
      setStream(mediaStream);
      setIsVideoOn(true);
      setIsMuted(false);
      setError(null);
      return true;
    } catch (err) {
      console.error('Failed to initialize media:', err);
      return false;
    }
  }, []);

  const toggleMute = useCallback(async () => {
    if (!streamRef.current) {
      const initialized = await initializeMediaIfNeeded();
      if (!initialized) return;
    }

    const audioTrack = streamRef.current?.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setIsMuted(!audioTrack.enabled);
      console.log(`Audio ${audioTrack.enabled ? 'unmuted' : 'muted'}`);
    }
  }, [initializeMediaIfNeeded]);

  const toggleVideo = useCallback(async () => {
    if (!streamRef.current) {
      const initialized = await initializeMediaIfNeeded();
      if (!initialized) return;
    }

    const videoTrack = streamRef.current?.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setIsVideoOn(videoTrack.enabled);
      console.log(`Video ${videoTrack.enabled ? 'enabled' : 'disabled'}`);
    }
  }, [initializeMediaIfNeeded]);

  return {
    stream,
    isMuted,
    isVideoOn,
    error,
    isInitializing,
    toggleMute,
    toggleVideo
  };
};
