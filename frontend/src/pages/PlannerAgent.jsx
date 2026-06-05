import React, { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../services/taskService';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { CalendarDays, Plus, Filter, Search, CheckCircle2, Clock, Loader2, ListTodo } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const STATUS_CONFIG = {
  All: { color: 'text-gray-500', dot: 'bg-gray-400', bg: 'bg-gray-50 dark:bg-white/5' },
  Pending: { color: 'text-amber-600', dot: 'bg-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10' },
  'In Progress': { color: 'text-blue-600', dot: 'bg-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
  Completed: { color: 'text-green-600', dot: 'bg-green-500', bg: 'bg-green-50 dark:bg-green-500/10' },
};

const PlannerAgent = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (data) => {
    try {
      const response = await createTask(data);
      setTasks([response.data, ...tasks]);
      setShowForm(false);
    } catch (error) {
      console.error('Failed to create task', error);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const taskToUpdate = tasks.find(t => t.id === id);
      setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
      await updateTask(id, { ...taskToUpdate, status: newStatus });
    } catch (error) {
      console.error('Failed to update status', error);
      fetchTasks();
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setTasks(tasks.filter(t => t.id !== id));
      await deleteTask(id);
    } catch (error) {
      console.error('Failed to delete task', error);
      fetchTasks();
    }
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = filter === 'All' || t.status === filter;
    return matchesSearch && matchesFilter;
  });

  const counts = {
    All: tasks.length,
    Pending: tasks.filter(t => t.status === 'Pending').length,
    'In Progress': tasks.filter(t => t.status === 'In Progress').length,
    Completed: tasks.filter(t => t.status === 'Completed').length,
  };

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/20 flex items-center justify-center">
            <CalendarDays className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">Planner Agent</h1>
            <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-0.5">Organize and manage your tasks intelligently.</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white text-[14px] font-bold rounded-xl shadow-md shadow-rose-500/20 transition-all active:scale-95"
        >
          <Plus className="h-4 w-4" />
          New Task
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-4 gap-3">
        {Object.entries(counts).map(([status, count]) => {
          const cfg = STATUS_CONFIG[status];
          return (
            <div key={status} className={`${cfg.bg} rounded-2xl px-4 py-3 border border-transparent dark:border-white/5 flex items-center gap-3 cursor-pointer transition-all hover:shadow-sm`} onClick={() => setFilter(status)}>
              <div className={`h-2.5 w-2.5 rounded-full ${cfg.dot} flex-shrink-0`} />
              <div>
                <p className={`text-[11px] font-bold uppercase tracking-wider ${cfg.color}`}>{status}</p>
                <p className="text-xl font-extrabold text-gray-900 dark:text-white">{count}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* ── Sidebar: Form & Filters ── */}
        <div className="lg:col-span-1 space-y-4">
          {showForm && (
            <div className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.15)] p-5 animate-fade-in relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 to-red-600 rounded-t-3xl" />
              <h3 className="text-[14px] font-bold text-gray-900 dark:text-white mb-4 mt-1">Create New Task</h3>
              <TaskForm onSubmit={handleCreateTask} onCancel={() => setShowForm(false)} />
            </div>
          )}

          <div className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.15)] p-5">
            {/* Search */}
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/20 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-500 transition-all placeholder:text-gray-400"
                placeholder="Search tasks…"
              />
            </div>

            {/* Filter */}
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Filter className="h-3 w-3" /> Filter by Status
            </p>
            <div className="space-y-1">
              {Object.keys(STATUS_CONFIG).map(f => {
                const cfg = STATUS_CONFIG[f];
                const isActive = filter === f;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-[13px] font-semibold flex items-center gap-2.5 transition-all duration-200 ${
                      isActive
                        ? `${cfg.bg} ${cfg.color} border border-current/20`
                        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
                    {f}
                    <span className="ml-auto text-[11px] font-bold text-gray-400 dark:text-gray-500">{counts[f]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Task List ── */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.15)] min-h-[400px] overflow-hidden">
            {/* List header */}
            <div className="px-6 py-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ListTodo className="h-4 w-4 text-rose-500" />
                <span className="text-[13px] font-bold text-gray-700 dark:text-gray-200">
                  {filter === 'All' ? 'All Tasks' : filter}
                  <span className="ml-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400">{filteredTasks.length}</span>
                </span>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="flex flex-col items-center gap-3">
                  <LoadingSpinner size="lg" className="text-rose-500" />
                  <p className="text-[13px] text-gray-400">Loading tasks…</p>
                </div>
              </div>
            ) : filteredTasks.length > 0 ? (
              <div className="divide-y divide-gray-50 dark:divide-white/5">
                {filteredTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={() => {}}
                    onDelete={handleDeleteTask}
                    onStatusChange={handleUpdateStatus}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center px-6 gap-4">
                <div className="h-20 w-20 rounded-3xl bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 flex items-center justify-center">
                  <CalendarDays className="h-10 w-10 text-rose-400 dark:text-rose-500" />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-gray-700 dark:text-gray-200">No tasks found</h3>
                  <p className="text-[13px] text-gray-400 dark:text-gray-500 mt-1.5 max-w-xs">
                    {searchQuery || filter !== 'All'
                      ? 'Try adjusting your search or filters.'
                      : "You don't have any tasks yet. Create one to get started!"}
                  </p>
                </div>
                {!searchQuery && filter === 'All' && (
                  <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl text-[13px] font-bold border border-rose-200 dark:border-rose-500/20 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    Create your first task
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlannerAgent;
