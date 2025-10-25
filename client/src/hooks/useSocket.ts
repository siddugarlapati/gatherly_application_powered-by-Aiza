import { useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { SOCKET_EVENTS } from '@gather/shared';
import { useRoomStore } from '../store/roomStore';
import { useAuthStore } from '../store/authStore';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
let socket: Socket | null = null;

export const useSocket = (roomId: string) => {
  const { addMessage, setParticipants } = useRoomStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (!socket) {
      socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5
      });
    }

    socket.emit(SOCKET_EVENTS.JOIN_ROOM, {
      roomId,
      userId: user?.id,
      userName: user?.displayName
    });

    socket.on(SOCKET_EVENTS.RECEIVE_MESSAGE, (message) => {
      addMessage(message);
    });

    socket.on(SOCKET_EVENTS.ROOM_USERS, ({ users }) => {
      setParticipants(users);
    });

    socket.on('room_history', (messages) => {
      messages.forEach((msg: any) => addMessage(msg));
    });

    return () => {
      socket?.emit(SOCKET_EVENTS.LEAVE_ROOM, { roomId });
    };
  }, [roomId, user, addMessage, setParticipants]);

  return socket;
};

export const getSocket = () => socket;
