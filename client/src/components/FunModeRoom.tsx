import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PhoneOff, Mic, MicOff, Video, VideoOff, MessageSquare, Music, MonitorUp, Gamepad2 } from 'lucide-react';
import Chat from './Chat';
import VideoGrid from './VideoGrid';
import YouTubePlayer from './YouTubePlayer';
import YouTubeSearch from './YouTubeSearch';
import MusicSearch from './MusicSearch';
import EmojiReactions from './EmojiReactions';
import MiniGames from './MiniGames';
import { useScreenShare } from '../hooks/useScreenShare';
import { useMediaStream } from '../hooks/useMediaStream';
import { useSocket } from '../hooks/useSocket';
import { useWebRTC } from '../hooks/useWebRTC';
import './FunModeRoom.css';

export default function FunModeRoom() {
  const { id: roomId } = useParams<{ id: string }>();
  const [showChat, setShowChat] = useState(true);
  const [showMediaPanel, setShowMediaPanel] = useState(false);
  const [showGames, setShowGames] = useState(false);
  const [activeMedia, setActiveMedia] = useState<'youtube' | 'music' | null>(null);
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);
  const { isSharing, startScreenShare, stopScreenShare } = useScreenShare();
  const { stream, isMuted, isVideoOn, toggleMute, toggleVideo } = useMediaStream();
  const socket = useSocket(roomId || '');
  const { remoteStreams } = useWebRTC({ socket, roomId: roomId || '', localStream: stream });
  const navigate = useNavigate();

  const handleLeave = () => {
    navigate('/home');
  };

  const handleScreenShare = async () => {
    if (isSharing) {
      stopScreenShare();
    } else {
      await startScreenShare();
    }
  };

  const handleMediaClick = () => {
    setShowMediaPanel(!showMediaPanel);
    if (!showMediaPanel) {
      setActiveMedia('youtube');
    }
  };

  const handleVideoSelect = (videoId: string) => {
    setCurrentVideoId(videoId);
    setShowMediaPanel(false);
  };

  return (
    <div className="fun-room">
      <div className="room-main">
        {currentVideoId ? (
          <YouTubePlayer 
            videoId={currentVideoId} 
            onClose={() => setCurrentVideoId(null)}
          />
        ) : (
          <VideoGrid stream={stream} isVideoOn={isVideoOn} isMuted={isMuted} remoteStreams={remoteStreams} />
        )}
      </div>

      {showChat && (
        <div className="room-sidebar">
          <Chat />
        </div>
      )}

      {showMediaPanel && (
        <div className="room-sidebar">
          <div className="media-panel-container">
            <div className="media-panel-header">
              <h3>Media</h3>
              <div className="media-tabs">
                <button 
                  onClick={() => setActiveMedia('youtube')}
                  className={`media-tab ${activeMedia === 'youtube' ? 'active' : ''}`}
                >
                  YouTube
                </button>
                <button 
                  onClick={() => setActiveMedia('music')}
                  className={`media-tab ${activeMedia === 'music' ? 'active' : ''}`}
                >
                  Music
                </button>
              </div>
            </div>
            {activeMedia === 'youtube' && (
              <YouTubeSearch onVideoSelect={handleVideoSelect} />
            )}
            {activeMedia === 'music' && <MusicSearch />}
          </div>
        </div>
      )}

      {showGames && (
        <div className="room-sidebar">
          <MiniGames />
        </div>
      )}

      <EmojiReactions />

      <div className="room-toolbar">
        <button 
          onClick={toggleMute} 
          className={`toolbar-btn ${isMuted ? 'danger' : ''}`}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
        </button>
        <button 
          onClick={toggleVideo} 
          className={`toolbar-btn ${!isVideoOn ? 'danger' : ''}`}
          title={isVideoOn ? 'Turn off camera' : 'Turn on camera'}
        >
          {isVideoOn ? <Video size={24} /> : <VideoOff size={24} />}
        </button>
        <button onClick={handleScreenShare} className={`toolbar-btn ${isSharing ? 'active' : ''}`}>
          <MonitorUp size={24} />
        </button>
        <button onClick={() => setShowChat(!showChat)} className={`toolbar-btn ${showChat ? 'active' : ''}`}>
          <MessageSquare size={24} />
        </button>
        <button onClick={handleMediaClick} className={`toolbar-btn ${showMediaPanel ? 'active' : ''}`}>
          <Music size={24} />
        </button>
        <button onClick={() => setShowGames(!showGames)} className={`toolbar-btn ${showGames ? 'active' : ''}`}>
          <Gamepad2 size={24} />
        </button>
        <button onClick={handleLeave} className="toolbar-btn leave-btn">
          <PhoneOff size={24} />
        </button>
      </div>
    </div>
  );
}
