import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { AGENT_TYPES, EMAIL_TONES } from '../utils/constants';
import { Mail, Copy, Check, Sparkles, Trash2, Plus } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const EmailAgent = () => {
  const { chatHistory, loading, sendMessage, clearChat } = useAgent();
  const [subject, setSubject] = useState('');
  const [purpose, setPurpose] = useState('');
  const [tone, setTone] = useState(EMAIL_TONES[0]);
  const [copied, setCopied] = useState(false);

  const agentType = AGENT_TYPES.EMAIL;
  const messages = chatHistory[agentType] || [];
  const generatedEmail = messages.slice().reverse().find(m => !m.isUser)?.text || '';

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!purpose.trim() || loading) return;
    const prompt = `Write an email with Tone: ${tone}. Subject: ${subject || 'No Subject'}. Purpose: ${purpose}`;
    sendMessage(agentType, { prompt });
  };

  const handleCopy = () => {
    if (!generatedEmail) return;
    navigator.clipboard.writeText(generatedEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toneColors = {
    Professional: 'from-blue-500 to-indigo-600',
    Friendly: 'from-green-500 to-emerald-600',
    Formal: 'from-gray-500 to-slate-600',
    Casual: 'from-orange-500 to-amber-600',
    Persuasive: 'from-purple-500 to-violet-600',
    Empathetic: 'from-pink-500 to-rose-600',
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col md:flex-row gap-5">
      {/* ── Input Panel ── */}
      <div className="w-full md:w-[340px] flex-shrink-0 bg-white dark:bg-[#111318] rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-gray-100 dark:border-white/5 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 dark:border-white/5 relative">
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
          <div className="flex items-center">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 shadow-lg shadow-purple-500/20 flex items-center justify-center mr-3.5">
              <Mail className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-gray-900 dark:text-white">Email Agent</h2>
              <p className="text-[12px] text-gray-500 dark:text-gray-400">Draft perfect emails instantly</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleGenerate} className="flex-1 flex flex-col overflow-y-auto p-5 space-y-4">
          <div>
            <label className="block text-[12px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Subject (Optional)</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/20 text-gray-900 dark:text-white text-[14px] focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all placeholder:text-gray-400"
              placeholder="e.g. Project Update"
            />
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Email Purpose <span className="text-red-400">*</span></label>
            <textarea
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/20 text-gray-900 dark:text-white text-[14px] focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all placeholder:text-gray-400 resize-none min-h-[130px]"
              placeholder="Briefly describe what you want to say in this email..."
              required
            />
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Tone</label>
            <div className="grid grid-cols-2 gap-2">
              {EMAIL_TONES.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`px-3 py-2 text-[13px] font-semibold rounded-xl border-2 transition-all duration-200 ${
                    tone === t
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 shadow-sm'
                      : 'border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:border-purple-300 dark:hover:border-purple-500/40'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-4 flex gap-2.5">
            <button
              type="button"
              onClick={() => { setSubject(''); setPurpose(''); clearChat(agentType); }}
              className="p-3 text-gray-400 hover:text-red-500 bg-gray-50 dark:bg-white/5 hover:bg-red-50 dark:hover:bg-red-500/10 border border-gray-200 dark:border-white/10 rounded-xl transition-all duration-200"
              title="Clear"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              type="submit"
              disabled={!purpose.trim() || loading}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-[14px] text-white bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-md shadow-purple-500/20 active:scale-[0.98]"
            >
              {loading ? <LoadingSpinner size="sm" /> : <Sparkles className="h-4 w-4" />}
              {loading ? 'Drafting…' : 'Generate Email'}
            </button>
          </div>
        </form>
      </div>

      {/* ── Preview Panel ── */}
      <div className="flex-1 bg-white dark:bg-[#111318] rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-gray-100 dark:border-white/5 flex flex-col overflow-hidden">
        {/* Preview Header */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-white/5 flex justify-between items-center bg-white/50 dark:bg-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
            <h3 className="text-[13px] font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wider">Email Preview</h3>
          </div>
          {generatedEmail && (
            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
                copied
                  ? 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-500/20'
                  : 'bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 hover:border-purple-300 dark:hover:border-purple-500/30 hover:text-purple-600 dark:hover:text-purple-400'
              }`}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          )}
        </div>

        {/* Preview Body */}
        <div className="flex-1 overflow-y-auto p-8 bg-[#FAFAFA] dark:bg-[#0B0E14]/50">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-gray-400">
              <div className="h-16 w-16 rounded-full bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center">
                <LoadingSpinner size="lg" className="text-purple-500" />
              </div>
              <p className="text-[14px] font-medium">Crafting your perfect email…</p>
            </div>
          ) : generatedEmail ? (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white dark:bg-[#111318] rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden">
                {/* Email chrome */}
                <div className="px-6 py-4 border-b border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-semibold text-gray-400 w-12">To:</span>
                    <span className="text-[13px] text-gray-500 dark:text-gray-400">recipient@example.com</span>
                  </div>
                  {subject && (
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-gray-400 w-12">Subject:</span>
                      <span className="text-[13px] font-semibold text-gray-700 dark:text-gray-200">{subject}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[11px] font-semibold text-gray-400 w-12">Tone:</span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20`}>{tone}</span>
                  </div>
                </div>
                <div className="p-6 text-[14px] text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed font-sans">
                  {generatedEmail}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="h-20 w-20 rounded-3xl bg-purple-50 dark:bg-purple-500/10 border border-purple-100 dark:border-purple-500/20 flex items-center justify-center">
                <Mail className="h-10 w-10 text-purple-400 dark:text-purple-500" />
              </div>
              <div>
                <p className="text-[16px] font-bold text-gray-700 dark:text-gray-200">Your email preview will appear here</p>
                <p className="text-[13px] text-gray-400 dark:text-gray-500 mt-1.5 max-w-xs">Fill out the form on the left and click Generate Email to get started.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailAgent;
