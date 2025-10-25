import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoomStore } from '../store/roomStore';
import { useAuthStore } from '../store/authStore';
import { RoomMode } from '@gather/shared';
import FunModeRoom from '../components/FunModeRoom';
import StudyModeRoom from '../components/StudyModeRoom';
import { useSocket } from '../hooks/useSocket';
import axios from 'axios';
import './Room.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Room() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentRoom, setRoom } = useRoomStore();
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useSocket(id!);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/rooms/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setRoom(response.data.room);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch room:', error);
        navigate('/home');
      }
    };

    fetchRoom();
  }, [id, token, setRoom, navigate]);

  if (loading) {
    return (
      <div className="room-loading">
        <div className="loading-spinner"></div>
        <p>Loading room...</p>
      </div>
    );
  }

  return (
    <div className="room-container">
      {currentRoom?.mode === RoomMode.FUN ? <FunModeRoom /> : <StudyModeRoom />}
    </div>
  );
}
