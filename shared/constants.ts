export const SOCKET_EVENTS = {
  // Connection
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  
  // Room
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',
  ROOM_USERS: 'room_users',
  
  // Chat
  SEND_MESSAGE: 'send_message',
  RECEIVE_MESSAGE: 'receive_message',
  
  // WebRTC
  OFFER: 'offer',
  ANSWER: 'answer',
  ICE_CANDIDATE: 'ice_candidate',
  
  // Media Sync
  MEDIA_STATE: 'media_state',
  MEDIA_CONTROL: 'media_control',
  
  // Whiteboard
  DRAW: 'draw',
  CLEAR_BOARD: 'clear_board',
  
  // Reactions
  SEND_REACTION: 'send_reaction',
  RECEIVE_REACTION: 'receive_reaction',
  
  // Screen Share
  START_SCREEN_SHARE: 'start_screen_share',
  STOP_SCREEN_SHARE: 'stop_screen_share',
  
  // Games
  START_GAME: 'start_game',
  GAME_ACTION: 'game_action',
  GAME_STATE: 'game_state',
  END_GAME: 'end_game'
} as const;

export const EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '👏', '🎉', '🔥'] as const;

export const API_ROUTES = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    VERIFY: '/api/auth/verify'
  },
  ROOMS: {
    CREATE: '/api/rooms/create',
    JOIN: '/api/rooms/join',
    GET: '/api/rooms/:id',
    LIST: '/api/rooms'
  },
  AI: {
    PROCESS: '/api/ai/process'
  },
  FILES: {
    UPLOAD: '/api/files/upload',
    GET: '/api/files/:id'
  }
} as const;
