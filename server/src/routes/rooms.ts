import { Router } from 'express';
import { Room } from '../models/Room.js';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const router = Router();

router.post('/create', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { name, mode, type, password } = req.body;
    
    const roomData: any = {
      name,
      mode,
      type,
      creatorId: req.userId,
      participants: [req.userId]
    };

    if (type === 'trusted' || type === 'hyperlock') {
      roomData.password = await bcrypt.hash(password, 10);
    }

    if (type === 'hyperlock') {
      roomData.accessKey = crypto.randomBytes(16).toString('hex');
    }

    const room = new Room(roomData);
    await room.save();

    res.json({ 
      room: { 
        id: room._id, 
        name: room.name, 
        mode: room.mode,
        type: room.type,
        accessKey: roomData.accessKey 
      } 
    });
  } catch (error) {
    res.status(500).json({ error: 'Room creation failed' });
  }
});

router.post('/join', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { roomId, password, accessKey } = req.body;
    
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (room.type === 'trusted' || room.type === 'hyperlock') {
      const isValid = await bcrypt.compare(password, room.password!);
      if (!isValid) {
        return res.status(401).json({ error: 'Invalid password' });
      }
    }

    if (room.type === 'hyperlock' && accessKey !== room.accessKey) {
      return res.status(401).json({ error: 'Invalid access key' });
    }

    if (!room.participants.includes(req.userId!)) {
      room.participants.push(req.userId!);
      await room.save();
    }

    res.json({ room });
  } catch (error) {
    res.status(500).json({ error: 'Failed to join room' });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }
    res.json({ room });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch room' });
  }
});

export default router;
