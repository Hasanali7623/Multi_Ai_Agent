import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { cn } from '../utils/helpers';
import { 
  LayoutDashboard, 
  Search, 
  Code, 
  FileText, 
  Mail, 
  CalendarDays, 
  User, 
  Settings, 
  LogOut,
  Sparkles,
  ChevronRight
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Research Agent', href: '/research', icon: Search },
  { name: 'Coding Agent', href: '/coding', icon: Code },
  { name: 'Notes Agent', href: '/notes', icon: FileText },
  { name: 'Email Agent', href: '/email', icon: Mail },
  { name: 'Planner Agent', href: '/planner', icon: CalendarDays },
];

const secondaryNavigation = [
  { name: 'Profile', href: '/profile', icon: User },
  { name: 'Settings', href: '/settings', icon: Settings },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const NavItem = ({ item }) => (
    <NavLink
      to={item.href}
      onClick={() => onClose?.()}
      className={({ isActive }) => cn(
        "group relative flex items-center justify-between px-3 py-2.5 text-[14px] font-medium rounded-xl transition-all duration-200 mb-1 mx-3",
        isActive
          ? "bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400"
          : "text-gray-600 dark:text-gray-400 hover:bg-gray-50/80 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-gray-200"
      )}
    >
      {({ isActive }) => (
        <>
          <div className="flex items-center">
            <div className={cn(
              "flex items-center justify-center h-8 w-8 rounded-lg mr-3 transition-all duration-200",
              isActive 
                ? "bg-white dark:bg-primary-500/20 shadow-sm text-primary-600 dark:text-primary-400" 
                : "bg-transparent group-hover:bg-white dark:group-hover:bg-white/5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"
            )}>
              <item.icon className="h-[18px] w-[18px]" />
            </div>
            <span>{item.name}</span>
          </div>
          {isActive && (
            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
          )}
        </>
      )}
    </NavLink>
  );

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-900/60 backdrop-blur-sm md:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar component */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-[270px] bg-white dark:bg-[#0B0E14] border-r border-gray-100 dark:border-dark-border flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0 shadow-2xl md:shadow-none",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Header */}
        <div className="flex h-[72px] shrink-0 items-center px-6 border-b border-gray-100 dark:border-dark-border/50">
          <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 shadow-lg shadow-primary-500/20 mr-3">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-[17px] font-bold tracking-tight text-gray-900 dark:text-white">
            Multi-<span className="text-primary-500">Agent</span>
          </span>
        </div>
        
        {/* Nav Links */}
        <div className="flex flex-1 flex-col overflow-y-auto py-6">
          <nav className="flex-1 space-y-1">
            <p className="px-6 text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">Agents</p>
            {navigation.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}

            <div className="mt-8">
              <p className="px-6 text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">Preferences</p>
              {secondaryNavigation.map((item) => (
                <NavItem key={item.name} item={item} />
              ))}
            </div>
          </nav>
        </div>
        
        {/* Footer */}
        <div className="shrink-0 p-4 border-t border-gray-100 dark:border-dark-border/50">
          <button
            onClick={handleLogout}
            className="group flex w-full items-center justify-between px-3 py-3 text-sm font-medium rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-gray-200 dark:hover:border-dark-border"
          >
            <div className="flex items-center">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center mr-3 shadow-sm border border-white dark:border-gray-700">
                 <User className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-[13px] text-gray-900 dark:text-white font-semibold leading-none mb-1.5">{user?.name || 'Current User'}</span>
                <span className="text-[11px] text-gray-500 hover:text-red-500 transition-colors flex items-center">
                  <LogOut className="h-3 w-3 mr-1" /> Sign out
                </span>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
