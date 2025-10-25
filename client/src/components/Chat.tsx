import { useState } from 'react';
import { Send } from 'lucide-react';
import { useRoomStore } from '../store/roomStore';
import { useAuthStore } from '../store/authStore';
import { SOCKET_EVENTS } from '@gather/shared';
import { getSocket } from '../hooks/useSocket';
import './Chat.css';

export default function Chat() {
  const [message, setMessage] = useState('');
  const { messages, currentRoom } = useRoomStore();
  const { user } = useAuthStore();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const socket = getSocket();
    socket?.emit(SOCKET_EVENTS.SEND_MESSAGE, {
      roomId: currentRoom?.id,
      userId: user?.id,
      userName: user?.displayName,
      content: message,
      timestamp: new Date()
    });

    setMessage('');
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h3>Chat</h3>
      </div>
      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className="chat-message">
            <div className="message-author">{msg.userName}</div>
            <div className="message-content">{msg.content}</div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="chat-input-form">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="chat-input"
        />
        <button type="submit" className="chat-send-btn">
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
