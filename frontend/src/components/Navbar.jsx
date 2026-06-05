import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ThemeToggle from './ThemeToggle';
import { Bell, Search, Menu, Code, FileText, Mail, CalendarDays, ChevronRight } from 'lucide-react';

const AGENTS = [
  { id: 'research', title: 'Research Agent', icon: Search, to: '/research', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 'coding', title: 'Coding Agent', icon: Code, to: '/coding', color: 'text-green-500', bg: 'bg-green-500/10' },
  { id: 'notes', title: 'Notes Agent', icon: FileText, to: '/notes', color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { id: 'email', title: 'Email Agent', icon: Mail, to: '/email', color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { id: 'planner', title: 'Planner Agent', icon: CalendarDays, to: '/planner', color: 'text-rose-500', bg: 'bg-rose-500/10' },
];

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredAgents = AGENTS.filter(agent => 
    agent.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between bg-white/70 dark:bg-[#0B0E14]/70 backdrop-blur-xl border-b border-gray-100 dark:border-white/5 px-4 sm:px-6 transition-all duration-300">
      <div className="flex items-center flex-1">
        <button
          type="button"
          className="mr-4 inline-flex items-center justify-center rounded-xl p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200 transition-colors md:hidden"
          onClick={onMenuClick}
        >
          <span className="sr-only">Open sidebar</span>
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        
        {/* Animated Search Bar */}
        <div className="hidden sm:block relative w-full max-w-md" ref={searchRef}>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className={`h-4 w-4 transition-colors duration-300 ${searchOpen || searchQuery ? 'text-primary-500' : 'text-gray-400'}`} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              className="block w-full rounded-2xl border-0 py-2.5 pl-10 pr-4 text-[13px] font-medium text-gray-900 bg-gray-50 dark:bg-black/20 ring-1 ring-inset ring-gray-200/50 dark:ring-white/5 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-500/50 dark:text-white dark:focus:bg-black/40 transition-all duration-300 shadow-sm"
              placeholder="Search agents (e.g. 'Coding')..."
            />
          </div>

          {/* Search Results Dropdown */}
          <div 
            className={`absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#111318] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-gray-100 dark:border-white/5 overflow-hidden transition-all duration-300 origin-top ${
              searchOpen && searchQuery ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'
            }`}
          >
            {filteredAgents.length > 0 ? (
              <div className="p-2 space-y-1">
                <p className="px-3 py-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Agents</p>
                {filteredAgents.map(agent => (
                  <button
                    key={agent.id}
                    onClick={() => {
                      navigate(agent.to);
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl transition-colors group"
                  >
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${agent.bg} ${agent.color}`}>
                      <agent.icon className="h-4 w-4" />
                    </div>
                    <span className="text-[13px] font-semibold text-gray-700 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {agent.title}
                    </span>
                    <ChevronRight className="h-4 w-4 ml-auto text-gray-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <Search className="h-6 w-6 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-[13px] text-gray-500 dark:text-gray-400">No agents found matching "{searchQuery}"</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-4">
        <ThemeToggle />
        
        {/* Animated Bell */}
        <button className="relative rounded-xl bg-gray-50 dark:bg-white/5 p-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 border border-gray-100 dark:border-white/5 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0">
          <span className="sr-only">View notifications</span>
          <Bell className="h-4.5 w-4.5" aria-hidden="true" />
          <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-[#0B0E14] animate-pulse" />
        </button>

        {/* Animated Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button 
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center rounded-xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-[#0B0E14] transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <span className="sr-only">Open user menu</span>
            <div className="h-9 w-9 bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white text-[14px] font-bold shadow-md">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </button>
          
          <div 
            className={`absolute right-0 z-50 mt-3 w-56 origin-top-right rounded-2xl bg-white dark:bg-[#111318] shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)] border border-gray-100 dark:border-white/5 transition-all duration-300 overflow-hidden ${
              profileOpen ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'
            }`}
          >
            <div className="px-4 py-3.5 border-b border-gray-50 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02]">
              <p className="text-[14px] font-bold text-gray-900 dark:text-white truncate mb-0.5">{user?.name || 'User'}</p>
              <p className="text-[12px] font-medium text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
            </div>
            <div className="p-1.5">
              <button 
                onClick={() => { setProfileOpen(false); navigate('/profile'); }}
                className="block w-full text-left px-3 py-2 rounded-xl text-[13px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Your Profile
              </button>
              <button 
                onClick={() => { setProfileOpen(false); navigate('/settings'); }}
                className="block w-full text-left px-3 py-2 rounded-xl text-[13px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Settings
              </button>
            </div>
            <div className="p-1.5 border-t border-gray-50 dark:border-white/5">
              <button
                onClick={() => {
                  setProfileOpen(false);
                  logout();
                  navigate('/login');
                }}
                className="block w-full text-left px-3 py-2 rounded-xl text-[13px] font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
