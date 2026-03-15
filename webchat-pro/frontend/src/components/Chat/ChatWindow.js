import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendMessage, deleteMessage } from '../../store/slices/chatSlice';
import { getInitials, getAvColor, formatTime, formatDate, EMOJI_LIST } from '../../utils/helpers';
import socket from '../../utils/socket';
import './ChatWindow.css';

const TypingIndicator = ({ name }) => (
  <div className="typing-wrap">
    <div className="typing-bubble">
      <span /><span /><span />
    </div>
    <div className="typing-label">{name} is typing…</div>
  </div>
);

const ChatWindow = ({ showToast }) => {
  const dispatch  = useDispatch();
  const { user }  = useSelector((s) => s.auth);
  const { messages, activeUser, msgLoading, typingUsers, onlineUsers } = useSelector((s) => s.chat);

  const [text, setText]           = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [isTyping, setIsTyping]   = useState(false);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);
  const typingTimer = useRef(null);

  const isOnline = activeUser && onlineUsers.includes(activeUser._id);
  const isOtherTyping = activeUser && typingUsers.includes(activeUser._id);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOtherTyping]);

  // Emit typing events
  const handleTyping = (val) => {
    setText(val);
    if (!isTyping && activeUser) {
      setIsTyping(true);
      socket.emit('user:typing', { receiverId: activeUser._id, senderId: user._id });
    }
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => {
      setIsTyping(false);
      socket.emit('user:typing-stop', { receiverId: activeUser._id, senderId: user._id });
    }, 1500);
  };

  const handleSend = useCallback(async () => {
    if (!text.trim() || !activeUser) return;
    const content = text.trim();
    setText('');
    setShowEmoji(false);
    setIsTyping(false);
    socket.emit('user:typing-stop', { receiverId: activeUser._id, senderId: user._id });

    try {
      await dispatch(sendMessage({ receiverId: activeUser._id, content })).unwrap();
      // Emit via socket for real-time delivery
      socket.emit('message:send', {
        receiverId: activeUser._id,
        senderId: user._id,
        senderName: user.name,
        content,
      });
    } catch {
      showToast('Failed to send message', 'error');
    }
  }, [text, activeUser, user, dispatch, showToast]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteMessage(id)).unwrap();
      showToast('Message deleted', 'info');
    } catch { showToast('Failed to delete', 'error'); }
  };

  // Group messages by date
  const grouped = messages.reduce((acc, msg) => {
    const date = formatDate(msg.createdAt);
    if (!acc[date]) acc[date] = [];
    acc[date].push(msg);
    return acc;
  }, {});

  if (!activeUser) {
    return (
      <div className="chat-empty-screen">
        <div className="chat-empty-inner">
          <div className="chat-empty-icon">💬</div>
          <h2 className="chat-empty-title">Welcome to WebChat Pro</h2>
          <p className="chat-empty-desc">Select a conversation or search for someone to start chatting</p>
          <div className="chat-empty-features">
            {['Real-time messaging via WebSocket', 'Online/offline presence tracking', 'Typing indicators', 'Chat history persisted in MongoDB'].map((f) => (
              <div key={f} className="feature-pill">✓ {f}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="chat-av-wrap">
            <div className={`av av-md ${getAvColor(activeUser.name)}`}>{getInitials(activeUser.name)}</div>
            <div className={`online-dot ${isOnline ? '' : 'offline'}`} />
          </div>
          <div>
            <div className="chat-contact-name">{activeUser.name}</div>
            <div className={`chat-contact-status ${isOnline ? 'online' : ''}`}>
              {isOtherTyping ? 'typing…' : isOnline ? 'Online' : 'Offline'}
            </div>
          </div>
        </div>
        <div className="chat-header-right">
          <div className="ws-badge">
            <div className="ws-dot" />WebSocket
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {msgLoading ? (
          <div className="loading-center"><div className="spinner" />Loading messages…</div>
        ) : messages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👋</div>
            <div className="empty-title">Say hello to {activeUser.name}!</div>
            <div className="empty-desc">This is the beginning of your conversation</div>
          </div>
        ) : (
          Object.entries(grouped).map(([date, msgs]) => (
            <div key={date}>
              <div className="date-divider"><span>{date}</span></div>
              {msgs.map((msg) => {
                const isMine = msg.senderId === user._id || msg.senderId?._id === user._id;
                return (
                  <div key={msg._id} className={`msg-row ${isMine ? 'mine' : 'theirs'}`}>
                    {!isMine && (
                      <div className={`av av-sm ${getAvColor(activeUser.name)}`}>
                        {getInitials(activeUser.name)}
                      </div>
                    )}
                    <div className="msg-group">
                      <div className={`msg-bubble ${isMine ? 'bubble-mine' : 'bubble-theirs'}`}>
                        {msg.content}
                      </div>
                      <div className={`msg-meta ${isMine ? 'meta-right' : ''}`}>
                        <span className="msg-time">{formatTime(msg.createdAt)}</span>
                        {isMine && (
                          <span className="msg-status">{msg.isRead ? '✓✓' : '✓'}</span>
                        )}
                        {isMine && (
                          <button className="msg-delete" onClick={() => handleDelete(msg._id)} title="Delete">
                            ✕
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))
        )}
        {isOtherTyping && <TypingIndicator name={activeUser.name} />}
        <div ref={bottomRef} />
      </div>

      {/* Emoji Picker */}
      {showEmoji && (
        <div className="emoji-picker">
          {EMOJI_LIST.map((e) => (
            <button key={e} className="emoji-btn" onClick={() => { setText((p) => p + e); inputRef.current?.focus(); }}>
              {e}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="chat-input-area">
        <button className="emoji-toggle" onClick={() => setShowEmoji((p) => !p)} title="Emoji">
          😊
        </button>
        <textarea
          ref={inputRef}
          className="chat-input"
          placeholder={`Message ${activeUser.name}…`}
          value={text}
          onChange={(e) => handleTyping(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
        />
        <button
          className={`send-btn ${text.trim() ? 'active' : ''}`}
          onClick={handleSend}
          disabled={!text.trim()}
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
