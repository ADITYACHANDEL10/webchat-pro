import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import store from './store';

import Auth       from './pages/Auth';
import Sidebar    from './components/Chat/Sidebar';
import ChatWindow from './components/Chat/ChatWindow';
import Toast      from './components/common/Toast';

import useSocket from './hooks/useSocket';
import useToast  from './hooks/useToast';

import './styles/global.css';
import './styles/components.css';
import './App.css';

// Main chat layout
const ChatLayout = () => {
  const { toasts, showToast, removeToast } = useToast();
  useSocket();

  return (
    <div className="chat-app">
      <Sidebar />
      <ChatWindow showToast={showToast} />
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

// Protected route
const Protected = ({ children }) => {
  const { user } = useSelector((s) => s.auth);
  return user ? children : <Navigate to="/login" replace />;
};

// Public route
const Public = ({ children }) => {
  const { user } = useSelector((s) => s.auth);
  return user ? <Navigate to="/" replace /> : children;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<Public><Auth /></Public>} />
    <Route path="/" element={<Protected><ChatLayout /></Protected>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const App = () => (
  <Provider store={store}>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </Provider>
);

export default App;
