import React from 'react';
import { cn, formatDate } from '../utils/helpers';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const MessageBubble = ({ message }) => {
  const isUser = message.isUser;

  return (
    <div className={cn("flex w-full mb-6", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("flex max-w-[80%] md:max-w-[70%]", isUser ? "flex-row-reverse" : "flex-row")}>
        <div className={cn("flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center mt-1", 
            isUser ? "ml-3 bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-400" 
                   : "mr-3 bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-400")}>
          {isUser ? <User size={16} /> : <Bot size={16} />}
        </div>
        
        <div className={cn("flex flex-col overflow-hidden max-w-full", isUser ? "items-end" : "items-start")}>
          <div className={cn(
            "px-4 py-3 rounded-2xl shadow-sm text-sm overflow-hidden",
            isUser 
              ? "bg-primary-600 text-white rounded-tr-sm whitespace-pre-wrap" 
              : "bg-white dark:bg-dark-surface border border-gray-100 dark:border-dark-border text-gray-800 dark:text-gray-200 rounded-tl-sm prose dark:prose-invert max-w-none break-words"
          )}>
            {isUser ? (
              message.text
            ) : (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.text}
              </ReactMarkdown>
            )}
          </div>
          <span className="text-xs text-gray-400 mt-1 px-1">
            {formatDate(message.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
