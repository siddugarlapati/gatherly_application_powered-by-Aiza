import { create } from 'zustand';
import { Room, Message } from '@gather/shared';

interface RoomState {
  currentRoom: Room | null;
  messages: Message[];
  participants: string[];
  setRoom: (room: Room) => void;
  addMessage: (message: Message) => void;
  setParticipants: (participants: string[]) => void;
  clearRoom: () => void;
}

export const useRoomStore = create<RoomState>((set) => ({
  currentRoom: null,
  messages: [],
  participants: [],
  setRoom: (room) => set({ currentRoom: room }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setParticipants: (participants) => set({ participants }),
  clearRoom: () => set({ currentRoom: null, messages: [], participants: [] })
}));
