import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchConversations, setActiveUser, clearMessages, fetchMessages } from '../../store/slices/chatSlice';
import { fetchUsers, searchUsers, clearSearch } from '../../store/slices/userSlice';
import { logoutUser } from '../../store/slices/authSlice';
import { markAllRead } from '../../store/slices/notificationSlice';
import { getInitials, getAvColor, truncate, timeAgo } from '../../utils/helpers';
import { useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user }             = useSelector((s) => s.auth);
  const { conversations, activeUser, onlineUsers } = useSelector((s) => s.chat);
  const { items: users, searchResults } = useSelector((s) => s.users);
  const { unreadCount }      = useSelector((s) => s.notifications);
  const [query, setQuery]    = useState('');
  const [tab, setTab]        = useState('chats'); // chats | people

  useEffect(() => {
    dispatch(fetchConversations());
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleSearch = (val) => {
    setQuery(val);
    if (val.trim()) dispatch(searchUsers(val));
    else dispatch(clearSearch());
  };

  const openChat = (contactUser) => {
    dispatch(setActiveUser(contactUser));
    dispatch(fetchMessages(contactUser._id));
    setQuery('');
    dispatch(clearSearch());
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  const displayList = tab === 'chats' ? conversations : users;
  const isOnline = (id) => onlineUsers.includes(id);

  return (
    <div className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">💬</div>
          <span className="sidebar-logo-text">Web<span>Chat</span></span>
        </div>
        <div className="sidebar-header-actions">
          {unreadCount > 0 && (
            <div className="notif-bubble" onClick={() => dispatch(markAllRead())}>
              {unreadCount}
            </div>
          )}
          <button className="sidebar-icon-btn" title="Logout" onClick={handleLogout}>
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="sidebar-search">
        <svg width="13" height="13" fill="none" stroke="#45455a" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          placeholder="Search people…"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
        />
        {query && <button className="clear-search" onClick={() => { setQuery(''); dispatch(clearSearch()); }}>✕</button>}
      </div>

      {/* Tabs */}
      <div className="sidebar-tabs">
        <button className={`tab-btn ${tab === 'chats' ? 'active' : ''}`} onClick={() => setTab('chats')}>
          Chats
          {conversations.length > 0 && <span className="tab-count">{conversations.length}</span>}
        </button>
        <button className={`tab-btn ${tab === 'people' ? 'active' : ''}`} onClick={() => setTab('people')}>
          People
          <span className="tab-count online-count">{onlineUsers.length}</span>
        </button>
      </div>

      {/* List */}
      <div className="sidebar-list">
        {/* Search results override */}
        {query && searchResults.length > 0 && (
          <div>
            <div className="list-section-label">Search Results</div>
            {searchResults.map((u) => (
              <div
                key={u._id}
                className={`contact-item ${activeUser?._id === u._id ? 'active' : ''}`}
                onClick={() => openChat(u)}
              >
                <div className="contact-av-wrap">
                  <div className={`av av-md ${getAvColor(u.name)}`}>{getInitials(u.name)}</div>
                  <div className={`online-dot sm ${isOnline(u._id) ? '' : 'offline'}`} />
                </div>
                <div className="contact-info">
                  <div className="contact-name">{u.name}</div>
                  <div className="contact-preview">{u.email}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Conversations tab */}
        {!query && tab === 'chats' && (
          conversations.length === 0 ? (
            <div className="empty-state" style={{ padding: '32px 16px' }}>
              <div className="empty-icon">💬</div>
              <div className="empty-title">No chats yet</div>
              <div className="empty-desc">Go to People tab to start</div>
            </div>
          ) : (
            conversations.map((conv) => {
              const other = conv.participants?.find((p) => p._id !== user?._id);
              if (!other) return null;
              return (
                <div
                  key={conv._id}
                  className={`contact-item ${activeUser?._id === other._id ? 'active' : ''}`}
                  onClick={() => openChat(other)}
                >
                  <div className="contact-av-wrap">
                    <div className={`av av-md ${getAvColor(other.name)}`}>{getInitials(other.name)}</div>
                    <div className={`online-dot sm ${isOnline(other._id) ? '' : 'offline'}`} />
                  </div>
                  <div className="contact-info">
                    <div className="contact-name-row">
                      <span className="contact-name">{other.name}</span>
                      <span className="contact-time">{timeAgo(conv.lastMessageAt)}</span>
                    </div>
                    <div className="contact-preview">{truncate(conv.lastMessage || 'Start chatting…', 35)}</div>
                  </div>
                </div>
              );
            })
          )
        )}

        {/* People tab */}
        {!query && tab === 'people' && (
          users.length === 0 ? (
            <div className="loading-center"><div className="spinner" />Loading…</div>
          ) : (
            users.map((u) => (
              <div
                key={u._id}
                className={`contact-item ${activeUser?._id === u._id ? 'active' : ''}`}
                onClick={() => openChat(u)}
              >
                <div className="contact-av-wrap">
                  <div className={`av av-md ${getAvColor(u.name)}`}>{getInitials(u.name)}</div>
                  <div className={`online-dot sm ${isOnline(u._id) ? '' : 'offline'}`} />
                </div>
                <div className="contact-info">
                  <div className="contact-name">{u.name}</div>
                  <div className="contact-preview">{isOnline(u._id) ? '🟢 Online' : 'Offline'}</div>
                </div>
              </div>
            ))
          )
        )}
      </div>

      {/* Me */}
      <div className="sidebar-me">
        <div className={`av av-sm ${getAvColor(user?.name || '')}`}>{getInitials(user?.name || '')}</div>
        <div className="me-info">
          <div className="me-name">{user?.name}</div>
          <div className="me-status">🟢 Online</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
