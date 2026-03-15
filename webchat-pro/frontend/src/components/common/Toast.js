import React from 'react';

const ICONS = { success: '✓', error: '✕', info: 'ℹ' };

const Toast = ({ toasts, removeToast }) => (
  <div className="toast-container">
    {toasts.map((t) => (
      <div key={t.id} className={`toast toast-${t.type}`} onClick={() => removeToast(t.id)}>
        <div className="toast-icon">{ICONS[t.type] || 'ℹ'}</div>
        <span>{t.message}</span>
      </div>
    ))}
  </div>
);

export default Toast;
