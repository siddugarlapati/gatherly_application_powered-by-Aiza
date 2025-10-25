import { useState, useRef } from 'react';
import { Upload, File, FileText, Video, Music, X, Loader } from 'lucide-react';
import './DocumentUpload.css';

interface UploadedDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  processed: boolean;
}

interface DocumentUploadProps {
  onDocumentsChange: (docs: UploadedDocument[]) => void;
}

export default function DocumentUpload({ onDocumentsChange }: DocumentUploadProps) {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = async (files: FileList) => {
    setUploading(true);
    const newDocs: UploadedDocument[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch('/api/documents/upload', {
          method: 'POST',
          body: formData,
        });

        if (response.ok) {
          const data = await response.json();
          newDocs.push({
            id: data.id,
            name: file.name,
            type: file.type,
            size: file.size,
            url: data.url,
            processed: false,
          });
        }
      } catch (error) {
        console.error('Upload failed:', error);
      }
    }

    const updatedDocs = [...documents, ...newDocs];
    setDocuments(updatedDocs);
    onDocumentsChange(updatedDocs);
    setUploading(false);

    // Process documents for AI
    newDocs.forEach(doc => processDocument(doc.id));
  };

  const processDocument = async (docId: string) => {
    try {
      await fetch(`/api/documents/process/${docId}`, {
        method: 'POST',
      });

      setDocuments(prev =>
        prev.map(doc =>
          doc.id === docId ? { ...doc, processed: true } : doc
        )
      );
    } catch (error) {
      console.error('Processing failed:', error);
    }
  };

  const removeDocument = (id: string) => {
    const updatedDocs = documents.filter(doc => doc.id !== id);
    setDocuments(updatedDocs);
    onDocumentsChange(updatedDocs);
  };

  const getFileIcon = (type: string) => {
    if (type.includes('pdf')) return <FileText size={20} />;
    if (type.includes('video')) return <Video size={20} />;
    if (type.includes('audio')) return <Music size={20} />;
    return <File size={20} />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="document-upload">
      <div
        className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleChange}
          accept=".pdf,.doc,.docx,.txt,.mp4,.mp3,.wav,.ppt,.pptx,.xls,.xlsx"
          style={{ display: 'none' }}
        />
        <Upload size={40} />
        <p>Drag & drop files or click to browse</p>
        <span>PDF, Word, Excel, PowerPoint, Video, Audio</span>
      </div>

      {uploading && (
        <div className="upload-progress">
          <Loader className="spinner" size={20} />
          <span>Uploading files...</span>
        </div>
      )}

      <div className="documents-list">
        {documents.map(doc => (
          <div key={doc.id} className="document-item">
            <div className="doc-icon">{getFileIcon(doc.type)}</div>
            <div className="doc-info">
              <div className="doc-name">{doc.name}</div>
              <div className="doc-meta">
                {formatFileSize(doc.size)}
                {doc.processed ? (
                  <span className="status-processed">✓ Processed</span>
                ) : (
                  <span className="status-processing">Processing...</span>
                )}
              </div>
            </div>
            <button
              className="remove-btn"
              onClick={() => removeDocument(doc.id)}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
