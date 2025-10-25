import { useState } from 'react';
import { Search, FileText, Sparkles } from 'lucide-react';
import './VectorSearch.css';

interface SearchResult {
  id: string;
  content: string;
  source: string;
  score: number;
  metadata?: any;
}

interface VectorSearchProps {
  documentIds: string[];
}

export default function VectorSearch({ documentIds }: VectorSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);

  const performSearch = async () => {
    if (!query.trim() || documentIds.length === 0) return;

    setSearching(true);
    try {
      const response = await fetch('/api/search/vector', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          documentIds,
          limit: 10,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setResults(data.results);
      }
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      performSearch();
    }
  };

  return (
    <div className="vector-search">
      <div className="search-header">
        <Sparkles size={20} />
        <h3>Semantic Search</h3>
      </div>

      <div className="search-input-container">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search across your documents..."
          className="search-input"
        />
        <button
          onClick={performSearch}
          className="search-btn"
          disabled={searching || documentIds.length === 0}
        >
          <Search size={20} />
        </button>
      </div>

      {searching && (
        <div className="searching-indicator">
          <Sparkles className="sparkle-spin" size={16} />
          Searching...
        </div>
      )}

      <div className="search-results">
        {results.map((result) => (
          <div key={result.id} className="result-item">
            <div className="result-header">
              <FileText size={16} />
              <span className="result-source">{result.source}</span>
              <span className="result-score">
                {Math.round(result.score * 100)}% match
              </span>
            </div>
            <div className="result-content">{result.content}</div>
          </div>
        ))}
      </div>

      {results.length === 0 && !searching && query && (
        <div className="no-results">
          <p>No results found. Try a different search term.</p>
        </div>
      )}
    </div>
  );
}
