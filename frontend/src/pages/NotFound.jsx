import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowRight, Sparkles } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] dark:bg-[#0B0E14] px-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary-500/8 dark:bg-primary-500/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/8 dark:bg-blue-500/15 blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg">
        {/* Floating icon */}
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-3xl bg-gradient-to-br from-primary-500 to-blue-600 shadow-2xl shadow-primary-500/20 mb-8 mx-auto">
          <Sparkles className="h-10 w-10 text-white" />
        </div>

        {/* 404 */}
        <div className="relative inline-block mb-4">
          <span className="text-[130px] font-black leading-none text-gray-100 dark:text-white/5 select-none tracking-tighter">
            404
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-[44px] font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-blue-600 tracking-tight">
            404
          </span>
        </div>

        <h2 className="text-[28px] font-extrabold tracking-tight text-gray-900 dark:text-white mb-3">
          Page Not Found
        </h2>
        <p className="text-[15px] text-gray-500 dark:text-gray-400 mb-10 leading-relaxed max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved to another universe by one of our AI agents.
        </p>

        <Link
          to="/dashboard"
          className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-primary-600 hover:bg-primary-700 text-white text-[15px] font-bold rounded-2xl shadow-lg shadow-primary-500/20 transition-all active:scale-95"
        >
          <Home className="h-5 w-5" />
          Back to Dashboard
          <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
