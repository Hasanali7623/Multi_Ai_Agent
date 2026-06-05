import React, { createContext, useState, useContext } from 'react';
import { chatWithAgent } from '../services/agentService';

export const AgentContext = createContext(null);

export const useAgent = () => useContext(AgentContext);

export const AgentProvider = ({ children }) => {
  const [chatHistory, setChatHistory] = useState({});
  const [currentAgent, setCurrentAgent] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (agentType, payload) => {
    // Add user message to chat
    const userMessage = {
      id: Date.now().toString(),
      text: payload.prompt || payload.subject || 'Sent a file',
      timestamp: new Date().toISOString(),
      isUser: true,
    };

    setChatHistory(prev => ({
      ...prev,
      [agentType]: [...(prev[agentType] || []), userMessage],
    }));

    setLoading(true);
    try {
      const res = await chatWithAgent(agentType, payload);
      const data = res.data;

      // Backend returns: { id, prompt, response, timestamp, agentType }
      // MessageBubble expects: { id, text, timestamp, isUser }
      const aiMessage = {
        id: data.id?.toString() || Date.now().toString() + '_ai',
        text: data.response || data.text || 'No response from AI.',
        timestamp: data.timestamp || new Date().toISOString(),
        isUser: false,
      };

      setChatHistory(prev => ({
        ...prev,
        [agentType]: [...(prev[agentType] || []), aiMessage],
      }));
    } catch (error) {
      console.error('Agent error:', error);
      const errMsg = error?.response?.data?.message || error?.message || 'Something went wrong. Please try again.';
      const errorMessage = {
        id: Date.now().toString() + '_err',
        text: `⚠️ ${errMsg}`,
        timestamp: new Date().toISOString(),
        isUser: false,
      };
      setChatHistory(prev => ({
        ...prev,
        [agentType]: [...(prev[agentType] || []), errorMessage],
      }));
    } finally {
      setLoading(false);
    }
  };

  const clearChat = (agentType) => {
    setChatHistory(prev => ({ ...prev, [agentType]: [] }));
  };

  const value = {
    chatHistory,
    currentAgent,
    setCurrentAgent,
    loading,
    sendMessage,
    clearChat,
  };

  return (
    <AgentContext.Provider value={value}>
      {children}
    </AgentContext.Provider>
  );
};
