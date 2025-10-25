import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PhoneOff, Mic, MicOff, Video, VideoOff, MessageSquare, Bot, FileText, MonitorUp, Upload, BookOpen, Mic2, Search } from 'lucide-react';
import Chat from './Chat';
import VideoGrid from './VideoGrid';
import AIAssistant from './AIAssistant';
import Whiteboard from './Whiteboard';
import EmojiReactions from './EmojiReactions';
import DocumentUpload from './DocumentUpload';
import NoteTaking from './NoteTaking';
import PodcastGenerator from './PodcastGenerator';
import VectorSearch from './VectorSearch';
import { useScreenShare } from '../hooks/useScreenShare';
import { useMediaStream } from '../hooks/useMediaStream';
import { useSocket } from '../hooks/useSocket';
import { useWebRTC } from '../hooks/useWebRTC';
import './StudyModeRoom.css';

export default function StudyModeRoom() {
  const { id: roomId } = useParams<{ id: string }>();
  const [showChat, setShowChat] = useState(true);
  const [showAI, setShowAI] = useState(false);
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showPodcast, setShowPodcast] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [uploadedDocuments, setUploadedDocuments] = useState<any[]>([]);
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

  return (
    <div className="study-room">
      <div className="room-main">
        {showWhiteboard ? <Whiteboard /> : <VideoGrid stream={stream} isVideoOn={isVideoOn} isMuted={isMuted} remoteStreams={remoteStreams} />}
      </div>

      {showChat && (
        <div className="room-sidebar">
          <Chat />
        </div>
      )}

      {showAI && (
        <div className="room-sidebar">
          <AIAssistant />
        </div>
      )}

      {showDocuments && (
        <div className="room-sidebar">
          <DocumentUpload onDocumentsChange={setUploadedDocuments} />
        </div>
      )}

      {showNotes && (
        <div className="room-sidebar">
          <NoteTaking documentIds={uploadedDocuments.map(d => d.id)} />
        </div>
      )}

      {showPodcast && (
        <div className="room-sidebar">
          <PodcastGenerator documentIds={uploadedDocuments.map(d => d.id)} />
        </div>
      )}

      {showSearch && (
        <div className="room-sidebar">
          <VectorSearch documentIds={uploadedDocuments.map(d => d.id)} />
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
        <button onClick={() => setShowChat(!showChat)} className="toolbar-btn">
          <MessageSquare size={24} />
        </button>
        <button onClick={() => setShowAI(!showAI)} className="toolbar-btn">
          <Bot size={24} />
        </button>
        <button onClick={() => setShowWhiteboard(!showWhiteboard)} className="toolbar-btn">
          <FileText size={24} />
        </button>
        <button onClick={() => setShowDocuments(!showDocuments)} className="toolbar-btn" title="Upload Documents">
          <Upload size={24} />
        </button>
        <button onClick={() => setShowNotes(!showNotes)} className="toolbar-btn" title="Notes">
          <BookOpen size={24} />
        </button>
        <button onClick={() => setShowPodcast(!showPodcast)} className="toolbar-btn" title="Podcast">
          <Mic2 size={24} />
        </button>
        <button onClick={() => setShowSearch(!showSearch)} className="toolbar-btn" title="Search">
          <Search size={24} />
        </button>
        <button onClick={handleLeave} className="toolbar-btn leave-btn">
          <PhoneOff size={24} />
        </button>
      </div>
    </div>
  );
}
