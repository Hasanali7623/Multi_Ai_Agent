import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { AGENT_TYPES } from '../utils/constants';
import ChatWindow from '../components/ChatWindow';
import { Send, Trash2, Code, Plus, Terminal } from 'lucide-react';

const CodingAgent = () => {
  const { chatHistory, loading, sendMessage, clearChat } = useAgent();
  const [prompt, setPrompt] = useState('');
  const agentType = AGENT_TYPES.CODING;
  const messages = chatHistory[agentType] || [];

  const handleSend = (e) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    
    sendMessage(agentType, { prompt });
    setPrompt('');
  };

  const handleQuickAction = (action) => {
    setPrompt(`${action}: \n`);
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col bg-white dark:bg-[#0B0E14] rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] border border-gray-100 dark:border-white/5 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 dark:border-white/5 flex justify-between items-center bg-white/50 dark:bg-[#0B0E14]/50 backdrop-blur-xl relative">
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-green-500/20 to-transparent"></div>
        <div className="flex items-center">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/20 flex items-center justify-center mr-4 relative overflow-hidden group">
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
            <Code className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
              Coding Agent
              <span className="px-2 py-0.5 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-bold uppercase tracking-wider border border-green-200 dark:border-green-500/20">Active</span>
            </h2>
            <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-0.5">Generate, debug, and explain code across multiple languages.</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => clearChat(agentType)}
            className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all duration-200 group relative"
            title="Clear Chat"
          >
            <Trash2 className="h-5 w-5" />
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Clear</span>
          </button>
          <button className="flex items-center px-4 py-2.5 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-[13px] font-semibold text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-all duration-200 shadow-sm">
            <Plus className="h-4 w-4 mr-1.5" />
            New Chat
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-hidden bg-[#FAFAFA] dark:bg-[#0B0E14]/50 relative flex flex-col">
         <ChatWindow messages={messages} loading={loading} />
      </div>

      {/* Input Area */}
      <div className="p-5 bg-white dark:bg-[#111318] border-t border-gray-100 dark:border-white/5 relative z-10 flex flex-col">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto w-full relative">
          <div className="relative border border-gray-200 dark:border-white/10 rounded-2xl bg-gray-50 dark:bg-black/20 focus-within:ring-2 focus-within:ring-green-500/50 focus-within:border-green-500 transition-all overflow-hidden shadow-sm">
            <div className="absolute top-4 left-4 flex items-center pointer-events-none">
              <Terminal className="h-5 w-5 text-green-500/50" />
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the code you want me to write or paste code to debug..."
              className="w-full pl-12 pr-4 py-4 min-h-[100px] resize-none bg-transparent text-gray-900 dark:text-white text-[14px] font-mono outline-none placeholder:text-gray-400 placeholder:font-sans"
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />
            <div className="flex justify-between items-center px-4 py-3 bg-white dark:bg-white/5 border-t border-gray-100 dark:border-white/5">
              <div className="flex space-x-2">
                <button type="button" onClick={() => handleQuickAction('Explain this code')} className="text-[12px] font-medium bg-gray-100 dark:bg-white/10 px-3 py-1.5 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">Explain</button>
                <button type="button" onClick={() => handleQuickAction('Refactor this code')} className="text-[12px] font-medium bg-gray-100 dark:bg-white/10 px-3 py-1.5 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">Refactor</button>
                <button type="button" onClick={() => handleQuickAction('Debug this code')} className="text-[12px] font-medium bg-gray-100 dark:bg-white/10 px-3 py-1.5 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">Debug</button>
              </div>
              <button
                type="submit"
                disabled={!prompt.trim() || loading}
                className="px-5 py-2.5 bg-green-600 text-white flex items-center rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:bg-gray-400 dark:disabled:bg-gray-800 disabled:cursor-not-allowed transition-all duration-200 shadow-md shadow-green-600/20 active:scale-95 text-[14px] font-semibold"
              >
                <span className="mr-2">Generate</span>
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CodingAgent;
