import mongoose from 'mongoose';

enum RoomMode {
  FUN = 'fun',
  STUDY = 'study'
}

enum RoomType {
  OPEN = 'open',
  TRUSTED = 'trusted',
  HYPERLOCK = 'hyperlock'
}

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mode: { type: String, enum: Object.values(RoomMode), required: true },
  type: { type: String, enum: Object.values(RoomType), required: true },
  creatorId: { type: String, required: true },
  password: String,
  accessKey: String,
  participants: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export const Room = mongoose.model('Room', roomSchema);
