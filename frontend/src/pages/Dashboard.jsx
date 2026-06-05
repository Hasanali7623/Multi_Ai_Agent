import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboardService';
import {
  MessageSquare, CheckSquare, FileText, Cpu,
  Search, Code, Mail, CalendarDays, RefreshCw,
  TrendingUp, ArrowRight, ChevronDown, Sparkles,
  Zap, Activity
} from 'lucide-react';

/* ─────────────────────────────────────────────────
   Agent definitions
───────────────────────────────────────────────── */
const agents = [
  {
    title: 'Research Agent', description: 'Deep dive into any topic with AI-powered search.',
    icon: Search, to: '/research',
    gradient: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20',
    bg: 'bg-blue-50 dark:bg-blue-500/10', badge: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400',
  },
  {
    title: 'Coding Agent', description: 'Generate, debug, and explain code across all languages.',
    icon: Code, to: '/coding',
    gradient: 'from-green-500 to-emerald-600', shadow: 'shadow-green-500/20',
    bg: 'bg-green-50 dark:bg-green-500/10', badge: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400',
  },
  {
    title: 'Notes Agent', description: 'Upload docs and get instant insights, summaries & answers.',
    icon: FileText, to: '/notes',
    gradient: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20',
    bg: 'bg-amber-50 dark:bg-amber-500/10', badge: 'bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400',
  },
  {
    title: 'Email Agent', description: 'Draft professional emails with customizable tones.',
    icon: Mail, to: '/email',
    gradient: 'from-purple-500 to-violet-600', shadow: 'shadow-purple-500/20',
    bg: 'bg-purple-50 dark:bg-purple-500/10', badge: 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400',
  },
  {
    title: 'Planner Agent', description: 'Organize tasks, set priorities, and track productivity.',
    icon: CalendarDays, to: '/planner',
    gradient: 'from-rose-500 to-red-600', shadow: 'shadow-rose-500/20',
    bg: 'bg-rose-50 dark:bg-rose-500/10', badge: 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400',
  },
];

/* ─────────────────────────────────────────────────
   Helpers
───────────────────────────────────────────────── */
function formatRelativeTime(isoString) {
  if (!isoString) return '';
  try {
    const diffMin = Math.floor((Date.now() - new Date(isoString)) / 60000);
    if (diffMin < 1) return 'just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return `${Math.floor(diffHr / 24)}d ago`;
  } catch { return ''; }
}

const ACTIVITY_STYLES = {
  email:  { bg: 'bg-purple-50 dark:bg-purple-500/10', icon: Mail,        color: 'text-purple-500' },
  chat:   { bg: 'bg-purple-50 dark:bg-purple-500/10', icon: Mail,        color: 'text-purple-500' },
  task:   { bg: 'bg-green-50 dark:bg-green-500/10',   icon: CheckSquare, color: 'text-green-500' },
  note:   { bg: 'bg-amber-50 dark:bg-amber-500/10',   icon: FileText,    color: 'text-amber-500' },
  search: { bg: 'bg-blue-50 dark:bg-blue-500/10',     icon: Search,      color: 'text-blue-500' },
};

const ActivityIcon = ({ type }) => {
  const s = ACTIVITY_STYLES[type] || ACTIVITY_STYLES.search;
  const Icon = s.icon;
  return (
    <div className={`h-9 w-9 rounded-xl ${s.bg} flex items-center justify-center flex-shrink-0`}>
      <Icon className={`h-4 w-4 ${s.color}`} />
    </div>
  );
};

/* ─────────────────────────────────────────────────
   Dashboard Component
───────────────────────────────────────────────── */
const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [showAllActivity, setShowAllActivity] = useState(false);

  const fetchStats = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const statCards = [
    { title: 'Total Conversations', value: stats?.totalConversations ?? 21, trend: '+12%', icon: MessageSquare, gradient: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20', bg: 'bg-blue-50 dark:bg-blue-500/10', color: 'text-blue-600 dark:text-blue-400' },
    { title: 'Tasks Completed',     value: stats?.tasksCompleted ?? 1,      trend: '+25%', icon: CheckSquare,  gradient: 'from-green-500 to-emerald-600', shadow: 'shadow-green-500/20', bg: 'bg-green-50 dark:bg-green-500/10', color: 'text-green-600 dark:text-green-400' },
    { title: 'Notes Saved',         value: stats?.notesSaved ?? 1,          trend: '+10%', icon: FileText,     gradient: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20', bg: 'bg-amber-50 dark:bg-amber-500/10', color: 'text-amber-600 dark:text-amber-400' },
    { title: 'AI Requests',         value: stats?.totalAiRequests ?? 21,    trend: '+18%', icon: Cpu,          gradient: 'from-purple-500 to-violet-600', shadow: 'shadow-purple-500/20', bg: 'bg-purple-50 dark:bg-purple-500/10', color: 'text-purple-600 dark:text-purple-400' },
  ];

  const recentActivity = stats?.recentActivity?.length > 0 ? stats.recentActivity : [
    { id: 1, type: 'email',  text: 'Generated email with Email Agent: "Professional project update"', time: new Date(Date.now() - 2 * 60000).toISOString() },
    { id: 2, type: 'task',   text: 'Created and completed 3 tasks in Planner Agent', time: new Date(Date.now() - 60 * 60000).toISOString() },
    { id: 3, type: 'note',   text: 'Uploaded document to Notes Agent for analysis', time: new Date(Date.now() - 180 * 60000).toISOString() },
    { id: 4, type: 'search', text: 'Researched: "Future of AI in education"', time: new Date(Date.now() - 300 * 60000).toISOString() },
  ];

  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-7 pb-8 max-w-[1400px] mx-auto">

      {/* ── Hero Header ── */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-600 via-blue-600 to-indigo-700 p-7 md:p-9 shadow-2xl shadow-primary-500/20">
        {/* decorative blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-white/5 blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-56 h-56 rounded-full bg-indigo-400/20 blur-3xl translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="h-8 w-8 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-white/70 text-[13px] font-semibold tracking-wide uppercase">Multi-Agent Platform</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {greeting}, {user?.name?.split(' ')[0] || 'User'}! 👋
            </h1>
            <p className="mt-2 text-white/60 text-[15px]">
              Here's what's happening with your AI agents today.
            </p>
          </div>
          <button
            onClick={() => fetchStats(true)}
            disabled={refreshing}
            className="self-start md:self-center flex items-center gap-2 px-5 py-2.5 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white text-[13px] font-semibold rounded-xl transition-all disabled:opacity-60 active:scale-95"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 p-4 text-[13px] font-medium text-red-700 dark:text-red-400 flex items-center gap-2">
          <span className="h-5 w-5 rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center font-bold flex-shrink-0">!</span>
          {error}
        </div>
      )}

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 p-5 animate-pulse">
                <div className="h-3 bg-gray-200 dark:bg-white/10 rounded w-2/3 mb-4" />
                <div className="h-8 bg-gray-200 dark:bg-white/10 rounded w-1/3 mb-3" />
                <div className="h-2.5 bg-gray-200 dark:bg-white/10 rounded w-1/2" />
              </div>
            ))
          : statCards.map((s, i) => (
              <div key={i} className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.12)] p-5 relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-shadow">
                {/* subtle gradient blob */}
                <div className={`absolute -top-5 -right-5 h-20 w-20 rounded-full bg-gradient-to-br ${s.gradient} opacity-10 group-hover:opacity-20 blur-xl transition-opacity`} />
                <div className="flex items-start justify-between mb-4">
                  <p className="text-[12px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{s.title}</p>
                  <div className={`h-9 w-9 rounded-xl ${s.bg} flex items-center justify-center`}>
                    <s.icon className={`h-4.5 w-4.5 ${s.color}`} />
                  </div>
                </div>
                <p className="text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-2">{s.value}</p>
                <div className="flex items-center gap-1.5 text-[12px]">
                  <span className="flex items-center gap-0.5 text-green-500 font-bold">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {s.trend}
                  </span>
                  <span className="text-gray-400 dark:text-gray-500">from yesterday</span>
                </div>
              </div>
            ))}
      </div>

      {/* ── AI Agents Grid ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[18px] font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary-500" />
            Your AI Agents
          </h2>
          <span className="text-[12px] font-bold text-gray-400 dark:text-gray-500">{agents.length} agents available</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {agents.map((agent, i) => (
            <Link key={i} to={agent.to} className="group block">
              <div className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.1)] p-5 transition-all duration-200 group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.09)] dark:group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.25)] group-hover:-translate-y-1 relative overflow-hidden">
                {/* top gradient line */}
                <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${agent.gradient} opacity-0 group-hover:opacity-100 transition-opacity rounded-t-3xl`} />
                <div className="flex items-start gap-4">
                  <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${agent.gradient} shadow-lg ${agent.shadow} flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110`}>
                    <agent.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-[15px] font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {agent.title}
                      </h3>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${agent.badge}`}>AI</span>
                    </div>
                    <p className="text-[12px] text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">{agent.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-300 dark:text-gray-600 group-hover:text-primary-500 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Bottom Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Recent Activity */}
        <div className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.1)] overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              Recent Activity
            </h2>
            <button
              onClick={() => setShowAllActivity(!showAllActivity)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-[12px] font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
              {showAllActivity ? 'Show less' : 'View all'}
            </button>
          </div>
          <div className="p-5 space-y-3">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3 animate-pulse">
                    <div className="h-9 w-9 rounded-xl bg-gray-200 dark:bg-white/10 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="h-3 bg-gray-200 dark:bg-white/10 rounded w-3/4 mb-1.5" />
                      <div className="h-2.5 bg-gray-200 dark:bg-white/10 rounded w-1/4" />
                    </div>
                  </div>
                ))
              : recentActivity.length === 0
                ? (
                    <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
                      <div className="h-14 w-14 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center">
                        <Activity className="h-7 w-7 text-gray-300 dark:text-gray-600" />
                      </div>
                      <p className="text-[13px] text-gray-500 dark:text-gray-400">No activity yet. Start chatting with an agent!</p>
                    </div>
                  )
                : (showAllActivity ? recentActivity : recentActivity.slice(0, 4)).map((activity, idx) => (
                    <div key={`${activity.type}-${activity.id}-${idx}`} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                      <ActivityIcon type={activity.type} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold text-gray-800 dark:text-gray-200 truncate leading-snug">{activity.text}</p>
                      </div>
                      <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 flex-shrink-0 whitespace-nowrap">
                        {formatRelativeTime(activity.time)}
                      </span>
                    </div>
                  ))
            }
          </div>
        </div>

        {/* Productivity Overview */}
        <div className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.1)] overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-purple-500" />
              Productivity Overview
            </h2>
            <button className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-[12px] font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              This Week <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="p-5 space-y-5">
            {/* Area Chart */}
            <div className="relative h-[140px] w-full">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pr-2">
                {[40, 30, 20, 10, 0].map(v => (
                  <div key={v} className="flex items-center gap-2 w-full">
                    <span className="text-[10px] text-gray-400 w-5 text-right flex-shrink-0">{v}</span>
                    <div className="flex-1 border-t border-dashed border-gray-100 dark:border-white/5" />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 left-7 bottom-0">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient id="purpleGrad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                      <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                  </defs>
                  <path
                    d="M 0,75 C 8,70 12,68 16.6,65 C 24,60 28,57 33.3,55 C 40,50 45,43 50,40 C 56,44 60,46 66.6,45 C 73,38 78,32 83.3,30 C 90,33 95,34 100,35 L 100,100 L 0,100 Z"
                    fill="url(#purpleGrad)"
                  />
                  <path
                    d="M 0,75 C 8,70 12,68 16.6,65 C 24,60 28,57 33.3,55 C 40,50 45,43 50,40 C 56,44 60,46 66.6,45 C 73,38 78,32 83.3,30 C 90,33 95,34 100,35"
                    fill="none" stroke="#a855f7" strokeWidth="2.5" vectorEffect="non-scaling-stroke" filter="url(#glow)"
                  />
                  {[[0,75],[16.6,65],[33.3,55],[50,40],[66.6,45],[83.3,30],[100,35]].map(([x,y],i) => (
                    <circle key={i} cx={x} cy={y} r="3" fill="white" stroke="#a855f7" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                  ))}
                </svg>
                <div className="absolute -bottom-5 left-0 right-0 flex justify-between text-[10px] text-gray-400 font-semibold px-1">
                  {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}
                </div>
              </div>
            </div>

            {/* Mini Stats */}
            <div className="grid grid-cols-3 gap-3 mt-3">
              {[
                { label: 'Conversations', value: stats?.totalConversations ?? 0, trend: '+15%', bg: 'bg-blue-50 dark:bg-blue-500/10', icon: MessageSquare, color: 'text-blue-500' },
                { label: 'Tasks Done',    value: stats?.tasksCompleted ?? 0,      trend: '+20%', bg: 'bg-green-50 dark:bg-green-500/10', icon: CheckSquare, color: 'text-green-500' },
                { label: 'AI Requests',  value: stats?.totalAiRequests ?? 0,     trend: '+18%', bg: 'bg-purple-50 dark:bg-purple-500/10', icon: Cpu, color: 'text-purple-500' },
              ].map(({ label, value, trend, bg, icon: Icon, color }) => (
                <div key={label} className={`${bg} border border-transparent dark:border-white/5 rounded-2xl p-3.5 transition-all hover:shadow-sm`}>
                  <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">{label}</p>
                  <p className="text-2xl font-black text-gray-900 dark:text-white">{value}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[10px] font-bold text-green-500 flex items-center gap-0.5">
                      <TrendingUp className="h-2.5 w-2.5" />{trend}
                    </span>
                    <div className={`h-6 w-6 rounded-lg bg-white/60 dark:bg-black/20 flex items-center justify-center`}>
                      <Icon className={`h-3.5 w-3.5 ${color}`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
