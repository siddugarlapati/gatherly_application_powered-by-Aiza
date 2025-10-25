import { useState } from 'react';
import { Mic, Play, Pause, Download, Loader } from 'lucide-react';
import './PodcastGenerator.css';

interface PodcastGeneratorProps {
  documentIds: string[];
}

export default function PodcastGenerator({ documentIds }: PodcastGeneratorProps) {
  const [generating, setGenerating] = useState(false);
  const [podcast, setPodcast] = useState<{ url: string; title: string } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [speakers, setSpeakers] = useState(2);
  const [style, setStyle] = useState('conversational');

  const generatePodcast = async () => {
    if (documentIds.length === 0) {
      alert('Please upload documents first');
      return;
    }

    setGenerating(true);
    try {
      const response = await fetch('/api/podcast/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentIds,
          speakers,
          style,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setPodcast({
          url: data.audioUrl,
          title: data.title,
        });
      }
    } catch (error) {
      console.error('Failed to generate podcast:', error);
    } finally {
      setGenerating(false);
    }
  };

  const togglePlay = () => {
    const audio = document.getElementById('podcast-audio') as HTMLAudioElement;
    if (audio) {
      if (playing) {
        audio.pause();
      } else {
        audio.play();
      }
      setPlaying(!playing);
    }
  };

  return (
    <div className="podcast-generator">
      <div className="podcast-header">
        <Mic size={24} />
        <h3>Podcast Generator</h3>
      </div>

      <div className="podcast-settings">
        <div className="setting-group">
          <label>Number of Speakers</label>
          <select value={speakers} onChange={(e) => setSpeakers(Number(e.target.value))}>
            <option value={1}>1 Speaker (Monologue)</option>
            <option value={2}>2 Speakers (Dialogue)</option>
            <option value={3}>3 Speakers (Panel)</option>
            <option value={4}>4 Speakers (Group)</option>
          </select>
        </div>

        <div className="setting-group">
          <label>Style</label>
          <select value={style} onChange={(e) => setStyle(e.target.value)}>
            <option value="conversational">Conversational</option>
            <option value="educational">Educational</option>
            <option value="interview">Interview</option>
            <option value="debate">Debate</option>
          </select>
        </div>
      </div>

      <button
        className="generate-btn"
        onClick={generatePodcast}
        disabled={generating || documentIds.length === 0}
      >
        {generating ? (
          <>
            <Loader className="spinner" size={20} />
            Generating Podcast...
          </>
        ) : (
          <>
            <Mic size={20} />
            Generate Podcast
          </>
        )}
      </button>

      {podcast && (
        <div className="podcast-player">
          <div className="player-info">
            <div className="podcast-title">{podcast.title}</div>
            <audio
              id="podcast-audio"
              src={podcast.url}
              onEnded={() => setPlaying(false)}
            />
          </div>

          <div className="player-controls">
            <button className="control-btn" onClick={togglePlay}>
              {playing ? <Pause size={24} /> : <Play size={24} />}
            </button>
            <a href={podcast.url} download className="control-btn">
              <Download size={24} />
            </a>
          </div>
        </div>
      )}

      {generating && (
        <div className="generation-info">
          <p>🎙️ Creating your podcast...</p>
          <p>This may take a few minutes depending on content length</p>
        </div>
      )}
    </div>
  );
}
