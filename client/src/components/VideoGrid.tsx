import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Video as VideoIcon, VideoOff } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import './VideoGrid.css';

interface VideoGridProps {
  stream: MediaStream | null;
  isVideoOn: boolean;
  isMuted?: boolean;
  remoteStreams?: Map<string, MediaStream>;
}

export default function VideoGrid({ stream, isVideoOn, isMuted = false, remoteStreams = new Map() }: VideoGridProps) {
  const { user } = useAuthStore();
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const [activeParticipant, setActiveParticipant] = useState<string>('you');

  useEffect(() => {
    if (localVideoRef.current && stream) {
      localVideoRef.current.srcObject = stream;
    }
  }, [stream]);

  // Set remote video streams
  useEffect(() => {
    remoteStreams.forEach((remoteStream, userId) => {
      const videoElement = remoteVideoRefs.current.get(userId);
      if (videoElement && videoElement.srcObject !== remoteStream) {
        videoElement.srcObject = remoteStream;
      }
    });
  }, [remoteStreams]);

  // Build participants list with real remote streams
  const allParticipants = [
    { id: 'you', name: user?.displayName || 'You', isLocal: true, stream },
    ...Array.from(remoteStreams.entries()).map(([userId, remoteStream], i) => ({
      id: userId,
      name: `Participant ${i + 1}`,
      isLocal: false,
      stream: remoteStream
    }))
  ];

  const activeUser = allParticipants.find(p => p.id === activeParticipant) || allParticipants[0];

  return (
    <div className="video-grid">
      {/* Main Video Display */}
      <div className="main-video-container">
        {activeUser.isLocal ? (
          isVideoOn && stream ? (
            <video ref={localVideoRef} autoPlay muted playsInline className="video-element" />
          ) : (
            <div className="video-placeholder">
              <div className="avatar">{user?.displayName?.slice(0, 2).toUpperCase() || 'ME'}</div>
              <div className="video-off-label">Camera Off</div>
            </div>
          )
        ) : (
          <div className="video-placeholder">
            <div className="avatar">{activeUser.name.slice(0, 2).toUpperCase()}</div>
            <div className="video-off-label">Waiting for video...</div>
          </div>
        )}

        <div className="video-controls-overlay">
          <div className="video-label">
            {activeUser.name}
          </div>
          <div className="video-status">
            <div className={`status-indicator ${isMuted ? 'muted' : 'active'}`}>
              {isMuted ? <MicOff size={16} /> : <Mic size={16} />}
            </div>
            <div className={`status-indicator ${isVideoOn ? 'active' : 'muted'}`}>
              {isVideoOn ? <VideoIcon size={16} /> : <VideoOff size={16} />}
            </div>
          </div>
        </div>
      </div>

      {/* Participants Strip */}
      {allParticipants.length > 1 && (
        <div className="participants-strip">
          {allParticipants.map((participant) => (
            <div
              key={participant.id}
              className={`participant-tile ${activeParticipant === participant.id ? 'active' : ''}`}
              onClick={() => setActiveParticipant(participant.id)}
            >
              {participant.stream ? (
                participant.isLocal ? (
                  <video
                    ref={localVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className="participant-video"
                  />
                ) : (
                  <video
                    ref={(el) => {
                      if (el) {
                        remoteVideoRefs.current.set(participant.id, el);
                      }
                    }}
                    autoPlay
                    playsInline
                    className="participant-video"
                  />
                )
              ) : (
                <div className="participant-placeholder">
                  <div className="participant-avatar">
                    {participant.name.slice(0, 2).toUpperCase()}
                  </div>
                </div>
              )}
              <div className="participant-name">{participant.name}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
