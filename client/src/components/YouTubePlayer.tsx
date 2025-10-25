import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import './YouTubePlayer.css';

interface YouTubePlayerProps {
  videoId: string;
  onClose: () => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export default function YouTubePlayer({ videoId, onClose }: YouTubePlayerProps) {
  const playerRef = useRef<any>(null);

  useEffect(() => {
    // Load YouTube IFrame API if not already loaded
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        initializePlayer();
      };
    } else {
      initializePlayer();
    }

    function initializePlayer() {
      if (window.YT && window.YT.Player) {
        playerRef.current = new window.YT.Player('youtube-player-main', {
          height: '100%',
          width: '100%',
          videoId: videoId,
          playerVars: {
            autoplay: 1,
            controls: 1,
            modestbranding: 1,
            rel: 0
          }
        });
      }
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, [videoId]);

  return (
    <div className="youtube-player-container">
      <button onClick={onClose} className="close-player-btn">
        <X size={20} />
        Close Video
      </button>
      <div className="youtube-player-wrapper">
        <div id="youtube-player-main"></div>
      </div>
    </div>
  );
}
