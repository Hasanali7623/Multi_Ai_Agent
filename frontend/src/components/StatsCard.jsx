import React from 'react';

const StatsCard = ({ title, value, icon: Icon, trend }) => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
            {title}
          </p>
          <p className="mt-2 text-3xl font-semibold text-gray-900 dark:text-white">
            {value}
          </p>
        </div>
        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-primary-600 dark:text-primary-400">
          <Icon className="h-6 w-6" />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-sm">
          <span className={trend.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
            {trend.isPositive ? '↑' : '↓'} {trend.value}%
          </span>
          <span className="ml-2 text-gray-500 dark:text-gray-400">from last month</span>
        </div>
      )}
    </div>
  );
};

export default StatsCard;
