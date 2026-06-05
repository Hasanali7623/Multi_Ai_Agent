import React from 'react';
import { FileText, Trash2, ExternalLink } from 'lucide-react';
import { formatDate } from '../utils/helpers';

const NoteCard = ({ note, onDelete, onView }) => {
  return (
    <div className="glass-card p-4 hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1" title={note.title}>
              {note.title}
            </h4>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatDate(note.createdAt || note.date)}
            </span>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
        {note.summary}
      </p>
      <div className="flex justify-between items-center pt-3 border-t border-gray-100 dark:border-dark-border">
        <button 
          onClick={() => onView(note)}
          className="text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 flex items-center"
        >
          View Details
          <ExternalLink className="ml-1 h-3 w-3" />
        </button>
        <button 
          onClick={() => onDelete(note.id)}
          className="p-1.5 text-gray-400 hover:text-red-500 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors opacity-0 group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
