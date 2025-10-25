export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

export enum RoomMode {
  FUN = 'fun',
  STUDY = 'study'
}

export enum RoomType {
  OPEN = 'open',
  TRUSTED = 'trusted',
  HYPERLOCK = 'hyperlock'
}

export interface Room {
  id: string;
  name: string;
  mode: RoomMode;
  type: RoomType;
  creatorId: string;
  password?: string;
  accessKey?: string;
  participants: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  roomId: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: Date;
}

export interface MediaState {
  isPlaying: boolean;
  currentTime: number;
  url: string;
  platform: 'youtube' | 'spotify';
}

export interface AIRequest {
  type: 'summarize' | 'question' | 'explain';
  content: string;
  context?: string;
}

export interface AIResponse {
  result: string;
  timestamp: Date;
}

export interface Reaction {
  id: string;
  userId: string;
  userName: string;
  emoji: string;
  timestamp: Date;
}

export interface FileUpload {
  id: string;
  name: string;
  url: string;
  type: string;
  uploadedBy: string;
  uploadedAt: Date;
}

export interface GameState {
  type: 'trivia' | 'drawing' | 'word-guess';
  active: boolean;
  currentQuestion?: string;
  options?: string[];
  answer?: string;
  scores: { [userId: string]: number };
}

export type Theme = 'light' | 'dark';
