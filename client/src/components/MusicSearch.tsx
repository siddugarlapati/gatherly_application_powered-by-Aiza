import { useState } from 'react';
import { Search, Play, Pause } from 'lucide-react';
import './MusicSearch.css';

interface Track {
  id: string;
  name: string;
  artist: string;
  album: string;
  preview_url: string | null;
  external_url: string;
  image: string;
}

export default function MusicSearch() {
  const [query, setQuery] = useState('');
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [audio] = useState(new Audio());

  const searchTracks = async () => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      // Using iTunes API as a free alternative
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=20`
      );
      const data = await response.json();

      const formattedTracks: Track[] = data.results.map((item: any) => ({
        id: item.trackId.toString(),
        name: item.trackName,
        artist: item.artistName,
        album: item.collectionName,
        preview_url: item.previewUrl,
        external_url: item.trackViewUrl,
        image: item.artworkUrl100
      }));

      setTracks(formattedTracks);
    } catch (error) {
      console.error('Music search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlay = (track: Track) => {
    if (currentlyPlaying === track.id) {
      audio.pause();
      setCurrentlyPlaying(null);
    } else {
      if (track.preview_url) {
        audio.src = track.preview_url;
        audio.play();
        setCurrentlyPlaying(track.id);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchTracks();
    }
  };

  return (
    <div className="music-search-container">
      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search for songs, artists, albums..."
          className="search-input"
        />
        <button onClick={searchTracks} className="search-btn" disabled={loading}>
          <Search size={20} />
        </button>
      </div>

      {loading && <div className="loading-text">Searching...</div>}

      <div className="tracks-list">
        {tracks.map((track) => (
          <div key={track.id} className="track-item">
            <img src={track.image} alt={track.name} className="track-image" />
            <div className="track-info">
              <div className="track-name">{track.name}</div>
              <div className="track-artist">{track.artist}</div>
              <div className="track-album">{track.album}</div>
            </div>
            {track.preview_url && (
              <button
                onClick={() => handlePlay(track)}
                className="play-btn"
              >
                {currentlyPlaying === track.id ? <Pause size={20} /> : <Play size={20} />}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
