import React, { useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../hooks/useAuth';
import {
  Moon, Sun, Monitor, Database, Shield, Trash2, Download,
  CheckCircle2, AlertTriangle, Loader2, Palette, HardDrive, Code2
} from 'lucide-react';
import api from '../services/api';

const SectionCard = ({ title, icon, iconBg, children }) => (
  <div className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.1)] overflow-hidden">
    <div className="px-6 py-5 border-b border-gray-100 dark:border-white/5 flex items-center gap-3">
      <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
      <h2 className="text-[15px] font-bold text-gray-900 dark:text-white">{title}</h2>
    </div>
    <div className="divide-y divide-gray-50 dark:divide-white/5">{children}</div>
  </div>
);

const SettingRow = ({ label, description, action }) => (
  <div className="flex items-center justify-between px-6 py-4">
    <div className="min-w-0 mr-4">
      <p className="text-[14px] font-semibold text-gray-900 dark:text-white">{label}</p>
      {description && <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>}
    </div>
    <div className="flex-shrink-0">{action}</div>
  </div>
);

const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const { logout } = useAuth();

  const [clearState, setClearState] = useState({ loading: false, done: false, error: null });
  const [exportState, setExportState] = useState({ loading: false });
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleClearHistory = async () => {
    setClearState({ loading: true, done: false, error: null });
    try {
      await api.delete('/chat-history');
      setClearState({ loading: false, done: true, error: null });
      setShowClearConfirm(false);
      setTimeout(() => setClearState({ loading: false, done: false, error: null }), 3000);
    } catch (e) {
      setClearState({ loading: false, done: false, error: 'Failed to clear history. Please try again.' });
    }
  };

  const handleExportData = async () => {
    setExportState({ loading: true });
    try {
      const [tasksRes, notesRes] = await Promise.all([
        api.get('/tasks').catch(() => ({ data: [] })),
        api.get('/agents/notes').catch(() => ({ data: [] })),
      ]);
      const exportData = {
        exportedAt: new Date().toISOString(),
        tasks: tasksRes.data,
        notes: (notesRes.data || []).map(n => ({ id: n.id, title: n.title, summary: n.summary, createdAt: n.createdAt })),
      };
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `multi-ai-agent-export-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Export failed', e);
    } finally {
      setExportState({ loading: false });
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-400">Configure your platform experience and manage your data.</p>
      </div>

      {/* ── Appearance ── */}
      <SectionCard
        title="Appearance"
        icon={<Palette className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />}
        iconBg="bg-indigo-50 dark:bg-indigo-500/10"
      >
        <SettingRow
          label="Theme"
          description="Switch between light and dark mode to suit your preference"
          action={
            <div className="flex p-1 bg-gray-100 dark:bg-white/10 rounded-xl gap-1">
              <button
                onClick={() => isDark && toggleTheme()}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold transition-all duration-200 ${
                  !isDark
                    ? 'bg-white dark:bg-[#1a2030] text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                <Sun className="h-4 w-4" />
                Light
              </button>
              <button
                onClick={() => !isDark && toggleTheme()}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold transition-all duration-200 ${
                  isDark
                    ? 'bg-white dark:bg-[#1a2030] text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                <Moon className="h-4 w-4" />
                Dark
              </button>
            </div>
          }
        />
      </SectionCard>

      {/* ── Data & Privacy ── */}
      <SectionCard
        title="Data & Privacy"
        icon={<HardDrive className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />}
        iconBg="bg-blue-50 dark:bg-blue-500/10"
      >
        {/* Clear Chat History */}
        <SettingRow
          label="Clear Chat History"
          description="Permanently delete all agent conversations — this cannot be undone"
          action={
            !showClearConfirm ? (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 rounded-xl text-[13px] font-semibold hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear All
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleClearHistory}
                  disabled={clearState.loading}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-[13px] font-semibold transition-colors disabled:opacity-60"
                >
                  {clearState.loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                  Confirm
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-3.5 py-2 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 rounded-xl text-[13px] font-semibold hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )
          }
        />
        {clearState.done && (
          <div className="mx-6 mb-3 flex items-center gap-2 text-[13px] text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-500/10 px-4 py-2.5 rounded-xl border border-green-100 dark:border-green-500/20">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            Chat history cleared successfully.
          </div>
        )}
        {clearState.error && (
          <p className="mx-6 mb-3 text-[12px] text-red-500 bg-red-50 dark:bg-red-500/10 px-4 py-2.5 rounded-xl border border-red-100 dark:border-red-500/20">{clearState.error}</p>
        )}

        {/* Export */}
        <SettingRow
          label="Export Your Data"
          description="Download all your tasks and notes as a JSON file"
          action={
            <button
              onClick={handleExportData}
              disabled={exportState.loading}
              className="flex items-center gap-1.5 px-3.5 py-2 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 rounded-xl text-[13px] font-semibold hover:bg-gray-50 dark:hover:bg-white/5 transition-colors disabled:opacity-60"
            >
              {exportState.loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
              Export JSON
            </button>
          }
        />
      </SectionCard>

      {/* ── Advanced ── */}
      <SectionCard
        title="Advanced"
        icon={<Code2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />}
        iconBg="bg-emerald-50 dark:bg-emerald-500/10"
      >
        <SettingRow
          label="Platform Version"
          description="Multi-Agent AI Platform — current release"
          action={
            <span className="text-[12px] px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400 font-mono font-bold">
              v1.0.0
            </span>
          }
        />
        <SettingRow
          label="Developer API Access"
          description="Backend API available at http://localhost:8080/api"
          action={
            <span className="flex items-center gap-1.5 text-[12px] px-3 py-1.5 rounded-xl bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-bold border border-green-200 dark:border-green-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Active
            </span>
          }
        />
      </SectionCard>
    </div>
  );
};

export default Settings;
