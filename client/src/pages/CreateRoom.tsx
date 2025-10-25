import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, BookOpen, Globe, X, Plus } from 'lucide-react';
import { RoomMode, RoomType } from '@gather/shared';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import './CreateRoom.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CreateRoom() {
  const [mode, setMode] = useState<RoomMode>(RoomMode.FUN);
  const [type, setType] = useState<RoomType>(RoomType.OPEN);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const { token } = useAuthStore();
  const navigate = useNavigate();

  const handleCreateRoom = async () => {
    try {
      const response = await axios.post(
        `${API_URL}/api/rooms/create`,
        { name, mode, type, password },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate(`/room/${response.data.room.id}`);
    } catch (error) {
      console.error('Room creation error:', error);
    }
  };

  return (
    <div className="create-room-container">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="create-room-content"
      >
        <button onClick={() => navigate('/home')} className="close-btn">
          <X size={18} />
        </button>

        <h1 className="create-room-title">Create New Room</h1>
        <p className="create-room-subtitle">Set up your collaboration space</p>

        <div className="form-section">
          <label className="section-label">Room Name</label>
          <input
            type="text"
            placeholder="Enter room name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="room-name-input"
          />
        </div>

        <div className="form-section">
          <label className="section-label">Room Mode</label>
          <div className="mode-grid">
            <button
              onClick={() => setMode(RoomMode.FUN)}
              className={`mode-card ${mode === RoomMode.FUN ? 'active' : ''}`}
            >
              <Gamepad2 className="mode-icon" size={24} />
              <div className="mode-title">Fun Mode</div>
            </button>

            <button
              onClick={() => setMode(RoomMode.STUDY)}
              className={`mode-card ${mode === RoomMode.STUDY ? 'active' : ''}`}
            >
              <BookOpen className="mode-icon" size={24} />
              <div className="mode-title">Study Mode</div>
            </button>
          </div>
          <p className="mode-description">
            {mode === RoomMode.FUN
              ? 'Entertainment features: YouTube sync, Spotify, games, and more!'
              : 'Productivity features: AI assistant, whiteboard, file sharing, and more!'}
          </p>
        </div>

        <div className="form-section">
          <label className="section-label">Access Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as RoomType)}
            className="access-dropdown"
          >
            <option value={RoomType.OPEN}>
              <Globe size={16} /> Open - Anyone can join
            </option>
            <option value={RoomType.TRUSTED}>Trusted - Password required</option>
            <option value={RoomType.HYPERLOCK}>Hyperlock - Password + Access key</option>
          </select>
        </div>

        {(type === RoomType.TRUSTED || type === RoomType.HYPERLOCK) && (
          <div className="form-section">
            <label className="section-label">Password</label>
            <input
              type="password"
              placeholder="Enter room password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="password-input"
            />
          </div>
        )}

        <button onClick={handleCreateRoom} disabled={!name} className="create-btn">
          <Plus size={18} />
          Create Room
        </button>
      </motion.div>
    </div>
  );
}
