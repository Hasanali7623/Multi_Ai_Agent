import React from 'react';
import { Link } from 'react-router-dom';

const AgentCard = ({ title, description, icon: Icon, to, colorClass }) => {
  return (
    <Link to={to} className="group block h-full">
      <div className="glass-card h-full p-6 hover:shadow-md hover:border-primary-200 dark:hover:border-primary-900/50 flex flex-col items-start transition-all duration-300 transform group-hover:-translate-y-1">
        <div className={`p-3 rounded-xl mb-4 ${colorClass}`}>
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 flex-1">
          {description}
        </p>
        <div className="mt-4 flex items-center text-sm font-medium text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
          Open Agent
          <svg className="ml-1 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
};

export default AgentCard;
