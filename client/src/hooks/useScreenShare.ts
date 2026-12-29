import { useEffect, useState, useRef } from 'react';
import { SOCKET_EVENTS } from '@gather/shared';
import { getSocket } from './useSocket';
import { useRoomStore } from '../store/roomStore';
import { createScreenCapture } from './screenCapture';

export const useScreenShare = () => {
  const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
  const captureRef = useRef<ReturnType<typeof createScreenCapture> | null>(null);
  const roomId = useRoomStore(state => state.currentRoom?.id);

  useEffect(() => {
    setScreenStream(null);
    if (!roomId) return;
    let active = true;
    const capture = createScreenCapture(
      () => navigator.mediaDevices.getDisplayMedia({ video: true, audio: false }),
      (next) => {
        if (active) setScreenStream(next);
        // The closure retains the old room when it is disposed.
        getSocket()?.emit(next ? SOCKET_EVENTS.START_SCREEN_SHARE : SOCKET_EVENTS.STOP_SCREEN_SHARE, { roomId });
      },
      () => console.warn('Screen sharing was canceled or unavailable.')
    );
    captureRef.current = capture;
    return () => {
      active = false;
      captureRef.current = null;
      capture.dispose();
    };
  }, [roomId]);

  return {
    isSharing: screenStream !== null,
    startScreenShare: async () => { await captureRef.current?.start(); },
    stopScreenShare: () => captureRef.current?.stop(),
    screenStream
  };
};
