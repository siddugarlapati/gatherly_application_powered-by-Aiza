import { useState, useEffect } from 'react';
import { Plus, Save, Trash2, Sparkles, FileText } from 'lucide-react';
import './NoteTaking.css';

interface Note {
  id: string;
  title: string;
  content: string;
  isAIGenerated: boolean;
  timestamp: number;
  sourceDocId?: string;
}

interface NoteTakingProps {
  documentIds: string[];
}

export default function NoteTaking({ documentIds }: NoteTakingProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const response = await fetch('/api/notes');
      if (response.ok) {
        const data = await response.json();
        setNotes(data);
      }
    } catch (error) {
      console.error('Failed to load notes:', error);
    }
  };

  const createNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      isAIGenerated: false,
      timestamp: Date.now(),
    };
    setActiveNote(newNote);
    setIsEditing(true);
  };

  const generateAINote = async (type: 'summary' | 'insights' | 'keypoints') => {
    if (documentIds.length === 0) {
      alert('Please upload documents first');
      return;
    }

    setGenerating(true);
    try {
      const response = await fetch('/api/notes/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentIds,
          type,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiNote: Note = {
          id: Date.now().toString(),
          title: `AI ${type.charAt(0).toUpperCase() + type.slice(1)}`,
          content: data.content,
          isAIGenerated: true,
          timestamp: Date.now(),
          sourceDocId: documentIds[0],
        };
        setNotes(prev => [aiNote, ...prev]);
        setActiveNote(aiNote);
        await saveNote(aiNote);
      }
    } catch (error) {
      console.error('Failed to generate AI note:', error);
    } finally {
      setGenerating(false);
    }
  };

  const saveNote = async (note: Note) => {
    try {
      await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(note),
      });
      
      setNotes(prev => {
        const existing = prev.find(n => n.id === note.id);
        if (existing) {
          return prev.map(n => n.id === note.id ? note : n);
        }
        return [note, ...prev];
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to save note:', error);
    }
  };

  const deleteNote = async (id: string) => {
    try {
      await fetch(`/api/notes/${id}`, { method: 'DELETE' });
      setNotes(prev => prev.filter(n => n.id !== id));
      if (activeNote?.id === id) {
        setActiveNote(null);
      }
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  };

  return (
    <div className="note-taking">
      <div className="notes-sidebar">
        <div className="notes-header">
          <h3>Notes</h3>
          <button className="icon-btn" onClick={createNewNote}>
            <Plus size={20} />
          </button>
        </div>

        <div className="ai-actions">
          <button
            className="ai-btn"
            onClick={() => generateAINote('summary')}
            disabled={generating || documentIds.length === 0}
          >
            <Sparkles size={16} />
            Summary
          </button>
          <button
            className="ai-btn"
            onClick={() => generateAINote('insights')}
            disabled={generating || documentIds.length === 0}
          >
            <Sparkles size={16} />
            Insights
          </button>
          <button
            className="ai-btn"
            onClick={() => generateAINote('keypoints')}
            disabled={generating || documentIds.length === 0}
          >
            <Sparkles size={16} />
            Key Points
          </button>
        </div>

        {generating && (
          <div className="generating-indicator">
            <Sparkles className="sparkle-spin" size={16} />
            Generating AI note...
          </div>
        )}

        <div className="notes-list">
          {notes.map(note => (
            <div
              key={note.id}
              className={`note-item ${activeNote?.id === note.id ? 'active' : ''}`}
              onClick={() => setActiveNote(note)}
            >
              <div className="note-item-header">
                <FileText size={16} />
                <span className="note-title">{note.title}</span>
                {note.isAIGenerated && <Sparkles size={12} className="ai-badge" />}
              </div>
              <div className="note-preview">
                {note.content.substring(0, 60)}...
              </div>
              <div className="note-timestamp">
                {new Date(note.timestamp).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="note-editor">
        {activeNote ? (
          <>
            <div className="editor-header">
              <input
                type="text"
                value={activeNote.title}
                onChange={(e) =>
                  setActiveNote({ ...activeNote, title: e.target.value })
                }
                className="note-title-input"
                disabled={!isEditing}
              />
              <div className="editor-actions">
                {isEditing ? (
                  <button
                    className="save-btn"
                    onClick={() => saveNote(activeNote)}
                  >
                    <Save size={20} />
                    Save
                  </button>
                ) : (
                  <button
                    className="edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit
                  </button>
                )}
                <button
                  className="delete-btn"
                  onClick={() => deleteNote(activeNote.id)}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
            <textarea
              value={activeNote.content}
              onChange={(e) =>
                setActiveNote({ ...activeNote, content: e.target.value })
              }
              className="note-content"
              placeholder="Start writing your notes..."
              disabled={!isEditing}
            />
          </>
        ) : (
          <div className="empty-state">
            <FileText size={48} />
            <p>Select a note or create a new one</p>
          </div>
        )}
      </div>
    </div>
  );
}
