import React, { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import NoteCard from '../components/NoteCard';
import { FileBox, UploadCloud, FileText, Search, AlertCircle, X, Sparkles } from 'lucide-react';

const ACCEPTED_TYPES = ['.pdf', '.txt', '.doc', '.docx', '.md'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

// Detect raw binary/PDF content that isn't human-readable
function isBinaryContent(text) {
  if (!text) return false;
  // PDF files start with %PDF, or contain many non-printable characters
  if (text.trimStart().startsWith('%PDF')) return true;
  const sample = text.slice(0, 500);
  const nonPrintable = sample.split('').filter(c => c.charCodeAt(0) < 32 && c !== '\n' && c !== '\r' && c !== '\t').length;
  return nonPrintable / sample.length > 0.1;
}

// Extract only readable lines from mixed content (e.g. text-based PDF)
function extractReadableText(text) {
  if (!text) return '';
  return text
    .split('\n')
    .filter(line => {
      const nonPrint = line.split('').filter(c => c.charCodeAt(0) < 32 && c !== '\t').length;
      return line.trim().length > 0 && nonPrint / Math.max(line.length, 1) < 0.2;
    })
    .join('\n')
    .trim();
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

const NotesAgent = () => {
  const [notes, setNotes] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadError, setUploadError] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await api.get('/agents/notes');
        setNotes(response.data || []);
      } catch (error) {
        console.error('Failed to fetch notes', error);
      }
    };
    fetchNotes();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_SIZE_BYTES) {
      setUploadError('File too large. Maximum size is 5 MB.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setUploadError(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post('/agents/notes/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setNotes((prev) => [response.data, ...prev]);
    } catch (error) {
      console.error('Upload failed', error);
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        'Upload failed. Please try again.';
      setUploadError(msg);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileUpload({ target: { files: [file] } });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/agents/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (selectedNote?.id === id) setSelectedNote(null);
    } catch (error) {
      console.error('Failed to delete note', error);
      setUploadError('Failed to delete note. Please try again.');
    }
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.summary?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div className="flex items-center">
          <div className="p-2 bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-lg mr-3">
            <FileBox className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notes Agent</h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Upload documents and extract insights instantly.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <div
          className="glass-card p-6 flex flex-col items-center justify-center text-center border-dashed border-2 border-gray-300 dark:border-dark-border min-h-[280px] relative"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            accept={ACCEPTED_TYPES.join(',')}
            disabled={isUploading}
          />

          {isUploading ? (
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-yellow-500 border-t-transparent mb-4" />
              <p className="text-gray-900 dark:text-white font-medium">Analyzing document…</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Extracting key insights</p>
            </div>
          ) : (
            <>
              <UploadCloud className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">Upload a Document</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-xs">
                Drag & drop or click to upload. Supported: TXT, MD, PDF, DOC, DOCX (max 5 MB).
              </p>
              <button className="mt-4 px-4 py-2 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-md text-sm font-medium pointer-events-none">
                Select File
              </button>
            </>
          )}
        </div>

        {/* Notes List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Error Banner */}
          {uploadError && (
            <div className="flex items-start gap-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-700 dark:text-red-400">Upload Failed</p>
                <p className="text-sm text-red-600 dark:text-red-300 mt-0.5">{uploadError}</p>
              </div>
              <button
                onClick={() => setUploadError(null)}
                className="text-red-400 hover:text-red-600 dark:hover:text-red-300 text-lg leading-none"
              >
                ×
              </button>
            </div>
          )}

          {/* Search */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full rounded-lg border-0 py-2.5 pl-10 pr-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-yellow-500 sm:text-sm sm:leading-6 dark:bg-dark-surface dark:text-white dark:ring-dark-border"
              placeholder="Search your notes and summaries…"
            />
          </div>

          {/* Notes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredNotes.length > 0 ? (
              filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={handleDelete}
                  onView={(n) => setSelectedNote(n)}
                />
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-gray-500 dark:text-gray-400">
                <FileText className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p className="font-medium">
                  {searchQuery ? 'No notes match your search.' : 'No notes yet.'}
                </p>
                {!searchQuery && (
                  <p className="text-sm mt-1">Upload a document on the left to get started.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Note Detail Modal — inside the root div */}
      {selectedNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedNote(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-card rounded-2xl p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedNote(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Title */}
            <div className="flex items-center gap-3 mb-6 pr-10">
              <div className="p-2 bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-lg flex-shrink-0">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white break-words">
                  {selectedNote.title}
                </h2>
                {selectedNote.createdAt && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {new Date(selectedNote.createdAt).toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            {/* AI Summary */}
            {selectedNote.summary && (
              <div className="mb-6 p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                  <span className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">AI Summary</span>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {selectedNote.summary}
                </p>
              </div>
            )}

            {/* Full Content */}
            {selectedNote.content && (() => {
              const binary = isBinaryContent(selectedNote.content);
              const readable = binary ? extractReadableText(selectedNote.content) : selectedNote.content;
              return (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Full Content</h3>
                    {binary && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-dark-border text-gray-500 dark:text-gray-400">
                        PDF / Binary — showing extracted text only
                      </span>
                    )}
                  </div>
                  {readable ? (
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border max-h-72 overflow-y-auto">
                      <pre className="text-xs text-gray-600 dark:text-gray-400 whitespace-pre-wrap font-mono leading-relaxed">
                        {readable}
                      </pre>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border text-center">
                      <FileText className="h-6 w-6 mx-auto mb-1 opacity-30 text-gray-500" />
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Binary PDF — no readable text could be extracted.<br />
                        The AI Summary above is based on what Gemini could parse.
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesAgent;
