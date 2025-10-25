import { useState, useEffect, useRef } from 'react';
import { Youtube, Music2 } from 'lucide-react';
import YouTubeSearch from './YouTubeSearch';
import MusicSearch from './MusicSearch';
import './MediaSync.css';

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  getCurrentTime: () => number;
  seekTo: (seconds: number) => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export default function MediaSync() {
  const [platform, setPlatform] = useState<'youtube' | 'music'>('youtube');
  const [videoId, setVideoId] = useState<string | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const playerRef = useRef<YouTubePlayer | null>(null);

  useEffect(() => {
    // Load YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }
  }, []);

  const handleVideoSelect = (id: string) => {
    setVideoId(id);
    setShowPlayer(true);
    
    setTimeout(() => {
      if (window.YT && window.YT.Player) {
        if (playerRef.current) {
          playerRef.current.stopVideo();
        }
        
        playerRef.current = new window.YT.Player('youtube-player', {
          height: '100%',
          width: '100%',
          videoId: id,
          playerVars: {
            autoplay: 1,
            controls: 1,
          }
        });
      }
    }, 100);
  };

  return (
    <div className="media-sync-container">
      <div className="media-header">
        <h3>Media Sync</h3>
      </div>
      
      <div className="platform-selector">
        <button
          onClick={() => {
            setPlatform('youtube');
            setShowPlayer(false);
          }}
          className={`platform-btn ${platform === 'youtube' ? 'active' : ''}`}
        >
          <Youtube size={20} />
          YouTube
        </button>
        <button
          onClick={() => {
            setPlatform('music');
            setShowPlayer(false);
          }}
          className={`platform-btn ${platform === 'music' ? 'active' : ''}`}
        >
          <Music2 size={20} />
          Music
        </button>
      </div>

      {platform === 'youtube' ? (
        showPlayer && videoId ? (
          <div className="media-player-wrapper">
            <button 
              onClick={() => setShowPlayer(false)} 
              className="back-to-search-btn"
            >
              ← Back to Search
            </button>
            <div className="media-player">
              <div id="youtube-player"></div>
            </div>
          </div>
        ) : (
          <YouTubeSearch onVideoSelect={handleVideoSelect} />
        )
      ) : (
        <MusicSearch />
      )}
    </div>
  );
}
