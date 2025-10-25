import { useState, useRef } from 'react';
import { Send, Loader, Upload, FileText, Sparkles } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import axios from 'axios';
import './AIAssistant.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
  file?: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileContext, setFileContext] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { token } = useAuthStore();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFile(file);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(
        `${API_URL}/api/ai/upload`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setFileContext(response.data.content);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `File "${file.name}" uploaded successfully! I can now answer questions about it.`
        }
      ]);
    } catch (error) {
      console.error('File upload failed:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Failed to upload file. Please try again.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async () => {
    if (!fileContext) return;

    setLoading(true);
    try {
      const response = await axios.post(
        `${API_URL}/api/ai/process`,
        { type: 'summarize', content: fileContext },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: response.data.result }
      ]);
    } catch (error) {
      console.error('Summarization failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExplain = async (concept: string) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_URL}/api/ai/process`,
        { type: 'explain', content: concept, context: fileContext },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: response.data.result }
      ]);
    } catch (error) {
      console.error('Explanation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user' as const, content: input };
    setMessages([...messages, userMessage]);
    const question = input;
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/ai/process`,
        { type: 'question', content: question, context: fileContext },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessages((prev) => [...prev, { role: 'assistant', content: response.data.result }]);
    } catch (error: any) {
      console.error('AI request failed:', error);
      let errorMessage = 'AI service is currently initializing. Please try again in a moment.';
      
      if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setMessages((prev) => [...prev, { 
        role: 'assistant', 
        content: `⚠️ ${errorMessage}\n\nTip: The AI service may take a moment to start. Please try your question again.` 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-container">
      <div className="ai-header">
        <h3>AI Assistant</h3>
      </div>

      <div className="ai-tools">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.doc,.docx"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
        <button onClick={() => fileInputRef.current?.click()} className="ai-tool-btn">
          <Upload size={16} />
          Upload File
        </button>
        {uploadedFile && (
          <>
            <button onClick={handleSummarize} className="ai-tool-btn">
              <FileText size={16} />
              Summarize
            </button>
            <button onClick={() => handleExplain(input || 'this concept')} className="ai-tool-btn">
              <Sparkles size={16} />
              Explain
            </button>
          </>
        )}
      </div>

      {uploadedFile && (
        <div className="uploaded-file-info">
          <FileText size={16} />
          <span>{uploadedFile.name}</span>
        </div>
      )}

      <div className="ai-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`ai-message ${msg.role}`}>
            <div className="message-content">{msg.content}</div>
          </div>
        ))}
        {loading && (
          <div className="ai-message assistant">
            <Loader className="spinner" size={20} />
          </div>
        )}
      </div>
      <form onSubmit={handleSend} className="ai-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI anything..."
          className="ai-input"
        />
        <button type="submit" className="ai-send-btn">
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
