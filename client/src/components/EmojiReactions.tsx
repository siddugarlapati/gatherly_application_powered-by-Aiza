import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smile } from 'lucide-react';
import { SOCKET_EVENTS, EMOJIS } from '@gather/shared';
import { getSocket } from '../hooks/useSocket';
import { useAuthStore } from '../store/authStore';
import { useRoomStore } from '../store/roomStore';
import './EmojiReactions.css';

interface FloatingReaction {
  id: string;
  emoji: string;
  x: number;
}

export default function EmojiReactions() {
  const [showPicker, setShowPicker] = useState(false);
  const [reactions, setReactions] = useState<FloatingReaction[]>([]);
  const { user } = useAuthStore();
  const { currentRoom } = useRoomStore();

  useEffect(() => {
    const socket = getSocket();
    
    socket?.on(SOCKET_EVENTS.RECEIVE_REACTION, (data) => {
      const newReaction: FloatingReaction = {
        id: Math.random().toString(36),
        emoji: data.emoji,
        x: Math.random() * 80 + 10
      };
      
      setReactions((prev) => [...prev, newReaction]);
      
      setTimeout(() => {
        setReactions((prev) => prev.filter((r) => r.id !== newReaction.id));
      }, 3000);
    });

    return () => {
      socket?.off(SOCKET_EVENTS.RECEIVE_REACTION);
    };
  }, []);

  const sendReaction = (emoji: string) => {
    const socket = getSocket();
    socket?.emit(SOCKET_EVENTS.SEND_REACTION, {
      roomId: currentRoom?.id,
      userId: user?.id,
      userName: user?.displayName,
      emoji,
      timestamp: new Date()
    });
    setShowPicker(false);
  };

  return (
    <>
      <div className="emoji-reactions-container">
        <AnimatePresence>
          {reactions.map((reaction) => (
            <motion.div
              key={reaction.id}
              className="floating-emoji"
              style={{ left: `${reaction.x}%` }}
              initial={{ bottom: 0, opacity: 1, scale: 0 }}
              animate={{ bottom: '100%', opacity: 0, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3, ease: 'easeOut' }}
            >
              {reaction.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="emoji-picker-wrapper">
        {showPicker && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="emoji-picker"
          >
            {EMOJIS.map((emoji) => (
              <button
                key={emoji}
                onClick={() => sendReaction(emoji)}
                className="emoji-btn"
              >
                {emoji}
              </button>
            ))}
          </motion.div>
        )}
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="emoji-trigger-btn"
        >
          <Smile size={24} />
        </button>
      </div>
    </>
  );
}
