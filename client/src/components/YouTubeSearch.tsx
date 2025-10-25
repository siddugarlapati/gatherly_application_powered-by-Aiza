import { useState } from 'react';
import { Search, Play } from 'lucide-react';
import './YouTubeSearch.css';

const YOUTUBE_API_KEY = 'AIzaSyAsRJIyAiDOQDSnkd9H37Bh_y9ACEKZsuA';

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
  description: string;
}

interface YouTubeSearchProps {
  onVideoSelect: (videoId: string) => void;
}

export default function YouTubeSearch({ onVideoSelect }: YouTubeSearchProps) {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);

  const searchVideos = async () => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&q=${encodeURIComponent(
          query
        )}&type=video&key=${YOUTUBE_API_KEY}`
      );
      const data = await response.json();

      const formattedVideos: Video[] = data.items.map((item: any) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails.medium.url,
        channelTitle: item.snippet.channelTitle,
        description: item.snippet.description
      }));

      setVideos(formattedVideos);
    } catch (error) {
      console.error('YouTube search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchVideos();
    }
  };

  return (
    <div className="youtube-search-container">
      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search for videos..."
          className="search-input"
        />
        <button onClick={searchVideos} className="search-btn" disabled={loading}>
          <Search size={20} />
        </button>
      </div>

      {loading && <div className="loading-text">Searching...</div>}

      <div className="videos-list">
        {videos.map((video) => (
          <div
            key={video.id}
            className="video-item"
            onClick={() => onVideoSelect(video.id)}
          >
            <img src={video.thumbnail} alt={video.title} className="video-thumbnail" />
            <div className="video-info">
              <div className="video-title">{video.title}</div>
              <div className="video-channel">{video.channelTitle}</div>
            </div>
            <button className="play-btn">
              <Play size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
