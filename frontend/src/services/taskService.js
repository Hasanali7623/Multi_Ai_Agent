import api from './api';
import { sleep, generateId } from '../utils/helpers';
import { TASK_STATUS, TASK_PRIORITIES } from '../utils/constants';



export const getTasks = async () => {
  const response = await api.get('/tasks');
  response.data = response.data.map(mapBackendTaskToFrontend);
  return response;
};

export const createTask = async (taskData) => {
  const payload = {
    ...taskData,
    priority: taskData.priority.toUpperCase(),
    status: taskData.status.toUpperCase().replace(' ', '_'),
    description: taskData.description || 'No description provided'
  };
  const response = await api.post('/tasks', payload);
  response.data = mapBackendTaskToFrontend(response.data);
  return response;
};

export const updateTask = async (id, updates) => {
  const payload = { ...updates };
  // Only map if the updates contain the frontend format (e.g. from UI dropdowns)
  if (payload.priority && payload.priority !== payload.priority.toUpperCase()) {
    payload.priority = payload.priority.toUpperCase();
  }
  if (payload.status && payload.status.includes(' ')) {
    payload.status = payload.status.toUpperCase().replace(' ', '_');
  } else if (payload.status && payload.status !== payload.status.toUpperCase()) {
    payload.status = payload.status.toUpperCase();
  }
  if ('description' in payload && !payload.description) {
    payload.description = 'No description provided';
  }
  const response = await api.put(`/tasks/${id}`, payload);
  response.data = mapBackendTaskToFrontend(response.data);
  return response;
};

const mapBackendTaskToFrontend = (task) => {
  return {
    ...task,
    priority: task.priority === 'HIGH' ? TASK_PRIORITIES.HIGH 
            : task.priority === 'MEDIUM' ? TASK_PRIORITIES.MEDIUM 
            : TASK_PRIORITIES.LOW,
    status: task.status === 'COMPLETED' ? TASK_STATUS.COMPLETED
          : task.status === 'IN_PROGRESS' ? TASK_STATUS.IN_PROGRESS
          : TASK_STATUS.PENDING
  };
};

export const deleteTask = async (id) => {

  return api.delete(`/tasks/${id}`);
};
