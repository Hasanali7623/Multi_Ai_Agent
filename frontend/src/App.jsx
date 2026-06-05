import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AgentProvider } from './context/AgentContext';
import ProtectedRoute from './routes/ProtectedRoute';

// Layout Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ResearchAgent from './pages/ResearchAgent';
import CodingAgent from './pages/CodingAgent';
import NotesAgent from './pages/NotesAgent';
import EmailAgent from './pages/EmailAgent';
import PlannerAgent from './pages/PlannerAgent';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

// Layout Wrapper
const AppLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-dark-bg transition-colors duration-200">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 w-full min-w-0 overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl h-full flex flex-col">
            {children}
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AgentProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
              
              {/* Agent Routes */}
              <Route path="/research" element={<AppLayout><ResearchAgent /></AppLayout>} />
              <Route path="/coding" element={<AppLayout><CodingAgent /></AppLayout>} />
              <Route path="/notes" element={<AppLayout><NotesAgent /></AppLayout>} />
              <Route path="/email" element={<AppLayout><EmailAgent /></AppLayout>} />
              <Route path="/planner" element={<AppLayout><PlannerAgent /></AppLayout>} />
              
              {/* User Routes */}
              <Route path="/profile" element={<AppLayout><Profile /></AppLayout>} />
              <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </AgentProvider>
    </AuthProvider>
  );
}

export default App;
