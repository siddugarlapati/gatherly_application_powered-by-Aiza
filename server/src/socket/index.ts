import { Server, Socket } from 'socket.io';
import { Message } from '../models/Message.js';

const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',
  ROOM_USERS: 'room_users',
  SEND_MESSAGE: 'send_message',
  RECEIVE_MESSAGE: 'receive_message',
  OFFER: 'offer',
  ANSWER: 'answer',
  ICE_CANDIDATE: 'ice_candidate',
  MEDIA_STATE: 'media_state',
  MEDIA_CONTROL: 'media_control',
  DRAW: 'draw',
  CLEAR_BOARD: 'clear_board',
  SEND_REACTION: 'send_reaction',
  RECEIVE_REACTION: 'receive_reaction',
  START_SCREEN_SHARE: 'start_screen_share',
  STOP_SCREEN_SHARE: 'stop_screen_share',
  START_GAME: 'start_game',
  GAME_ACTION: 'game_action',
  GAME_STATE: 'game_state',
  END_GAME: 'end_game'
} as const;

interface RoomUsers {
  [roomId: string]: Set<string>;
}

const roomUsers: RoomUsers = {};

export const setupSocketHandlers = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    console.log('User connected:', socket.id);

    socket.on(SOCKET_EVENTS.JOIN_ROOM, async ({ roomId, userId, userName }) => {
      socket.join(roomId);
      
      if (!roomUsers[roomId]) {
        roomUsers[roomId] = new Set();
      }
      roomUsers[roomId].add(socket.id);

      io.to(roomId).emit(SOCKET_EVENTS.ROOM_USERS, {
        users: Array.from(roomUsers[roomId])
      });

      const messages = await Message.find({ roomId }).sort({ timestamp: -1 }).limit(50);
      socket.emit('room_history', messages.reverse());
    });

    socket.on(SOCKET_EVENTS.SEND_MESSAGE, async (data) => {
      const message = new Message(data);
      await message.save();
      
      io.to(data.roomId).emit(SOCKET_EVENTS.RECEIVE_MESSAGE, message);
    });

    socket.on(SOCKET_EVENTS.MEDIA_CONTROL, (data) => {
      socket.to(data.roomId).emit(SOCKET_EVENTS.MEDIA_STATE, data.state);
    });

    socket.on(SOCKET_EVENTS.OFFER, (data) => {
      socket.to(data.to).emit(SOCKET_EVENTS.OFFER, {
        offer: data.offer,
        from: socket.id
      });
    });

    socket.on(SOCKET_EVENTS.ANSWER, (data) => {
      socket.to(data.to).emit(SOCKET_EVENTS.ANSWER, {
        answer: data.answer,
        from: socket.id
      });
    });

    socket.on(SOCKET_EVENTS.ICE_CANDIDATE, (data) => {
      socket.to(data.to).emit(SOCKET_EVENTS.ICE_CANDIDATE, {
        candidate: data.candidate,
        from: socket.id
      });
    });

    socket.on(SOCKET_EVENTS.DRAW, (data) => {
      socket.to(data.roomId).emit(SOCKET_EVENTS.DRAW, data);
    });

    socket.on(SOCKET_EVENTS.SEND_REACTION, (data) => {
      io.to(data.roomId).emit(SOCKET_EVENTS.RECEIVE_REACTION, data);
    });

    socket.on(SOCKET_EVENTS.START_SCREEN_SHARE, (data) => {
      socket.to(data.roomId).emit(SOCKET_EVENTS.START_SCREEN_SHARE, {
        userId: socket.id
      });
    });

    socket.on(SOCKET_EVENTS.STOP_SCREEN_SHARE, (data) => {
      socket.to(data.roomId).emit(SOCKET_EVENTS.STOP_SCREEN_SHARE, {
        userId: socket.id
      });
    });

    socket.on(SOCKET_EVENTS.START_GAME, (data) => {
      const gameState = {
        type: data.type,
        active: true,
        currentQuestion: data.question,
        options: data.options,
        answer: data.answer,
        scores: {}
      };
      io.to(data.roomId).emit(SOCKET_EVENTS.GAME_STATE, gameState);
    });

    socket.on(SOCKET_EVENTS.GAME_ACTION, (data) => {
      // Handle game actions like answering questions
      socket.to(data.roomId).emit(SOCKET_EVENTS.GAME_ACTION, data);
    });

    socket.on(SOCKET_EVENTS.END_GAME, (data) => {
      io.to(data.roomId).emit(SOCKET_EVENTS.GAME_STATE, {
        type: null,
        active: false,
        scores: {}
      });
    });

    socket.on(SOCKET_EVENTS.LEAVE_ROOM, ({ roomId }) => {
      socket.leave(roomId);
      if (roomUsers[roomId]) {
        roomUsers[roomId].delete(socket.id);
        io.to(roomId).emit(SOCKET_EVENTS.ROOM_USERS, {
          users: Array.from(roomUsers[roomId])
        });
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      for (const roomId in roomUsers) {
        if (roomUsers[roomId].has(socket.id)) {
          roomUsers[roomId].delete(socket.id);
          io.to(roomId).emit(SOCKET_EVENTS.ROOM_USERS, {
            users: Array.from(roomUsers[roomId])
          });
        }
      }
    });
  });
};
