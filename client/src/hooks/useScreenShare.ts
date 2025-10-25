import { useState, useRef } from 'react';
import { SOCKET_EVENTS } from '@gather/shared';
import { getSocket } from './useSocket';
import { useRoomStore } from '../store/roomStore';

export const useScreenShare = () => {
  const [isSharing, setIsSharing] = useState(false);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const { currentRoom } = useRoomStore();

  const startScreenShare = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' },
        audio: false
      });

      screenStreamRef.current = stream;
      setIsSharing(true);

      const socket = getSocket();
      socket?.emit(SOCKET_EVENTS.START_SCREEN_SHARE, {
        roomId: currentRoom?.id
      });

      stream.getVideoTracks()[0].onended = () => {
        stopScreenShare();
      };
    } catch (error) {
      console.error('Error starting screen share:', error);
    }
  };

  const stopScreenShare = () => {
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach((track) => track.stop());
      screenStreamRef.current = null;
    }

    setIsSharing(false);

    const socket = getSocket();
    socket?.emit(SOCKET_EVENTS.STOP_SCREEN_SHARE, {
      roomId: currentRoom?.id
    });
  };

  return {
    isSharing,
    startScreenShare,
    stopScreenShare,
    screenStream: screenStreamRef.current
  };
};
