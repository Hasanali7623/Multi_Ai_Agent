import api from './api';
import { sleep, generateId } from '../utils/helpers';
import { AGENT_TYPES } from '../utils/constants';



export const chatWithAgent = async (agentType, payload) => {

  // Real API call
  return api.post(`/agents/${agentType}`, payload);
};

// Note upload is handled directly in NotesAgent.jsx via POST /agents/notes (JSON)


