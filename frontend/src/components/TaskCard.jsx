import React from 'react';
import { CheckCircle, Clock, Trash2, Edit2 } from 'lucide-react';
import { TASK_STATUS, TASK_PRIORITIES } from '../utils/constants';
import { cn, formatDate } from '../utils/helpers';

const priorityColors = {
  [TASK_PRIORITIES.HIGH]: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800',
  [TASK_PRIORITIES.MEDIUM]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
  [TASK_PRIORITIES.LOW]: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800',
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isCompleted = task.status === TASK_STATUS.COMPLETED;

  return (
    <div className={cn(
      "glass-card p-4 transition-all duration-300",
      isCompleted ? "opacity-75" : "hover:-translate-y-1 hover:shadow-md"
    )}>
      <div className="flex justify-between items-start">
        <div className="flex items-start space-x-3">
          <button 
            onClick={() => onStatusChange(task.id, isCompleted ? TASK_STATUS.PENDING : TASK_STATUS.COMPLETED)}
            className={cn(
              "mt-1 flex-shrink-0 transition-colors",
              isCompleted ? "text-primary-500" : "text-gray-300 hover:text-primary-400 dark:text-gray-600"
            )}
          >
            <CheckCircle className="h-5 w-5" />
          </button>
          <div>
            <h4 className={cn(
              "text-sm font-medium",
              isCompleted ? "text-gray-400 line-through" : "text-gray-900 dark:text-white"
            )}>
              {task.title}
            </h4>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
              {task.description}
            </p>
            <div className="mt-2 flex items-center space-x-2">
              <span className={cn("inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border", priorityColors[task.priority])}>
                {task.priority}
              </span>
              <span className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                <Clock className="mr-1 h-3 w-3" />
                {formatDate(task.date)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity md:opacity-100">
          <button 
            onClick={() => onEdit(task)}
            className="p-1.5 text-gray-400 hover:text-primary-500 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-gray-400 hover:text-red-500 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
