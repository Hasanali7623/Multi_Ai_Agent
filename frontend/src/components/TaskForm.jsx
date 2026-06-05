import React from 'react';
import { TASK_PRIORITIES, TASK_STATUS } from '../utils/constants';

import { useForm as useReactHookForm } from 'react-hook-form';
const TaskForm = ({ onSubmit, initialData = null, onCancel }) => {
  const { register, handleSubmit, formState: { errors } } = useReactHookForm({
    defaultValues: initialData || {
      title: '',
      description: '',
      priority: TASK_PRIORITIES.MEDIUM,
      status: TASK_STATUS.PENDING
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
        <input 
          {...register('title', { required: 'Title is required' })}
          className="mt-1 input-field"
          placeholder="Task title"
        />
        {errors.title && <span className="text-xs text-red-500 mt-1">{errors.title.message}</span>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
        <textarea 
          {...register('description')}
          className="mt-1 input-field min-h-[100px]"
          placeholder="Task description..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Priority</label>
          <select {...register('priority')} className="mt-1 input-field">
            {Object.values(TASK_PRIORITIES).map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
          <select {...register('status')} className="mt-1 input-field">
            {Object.values(TASK_STATUS).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t dark:border-dark-border">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary">
          {initialData ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
