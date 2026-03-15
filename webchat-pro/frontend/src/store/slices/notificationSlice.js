import { createSlice } from '@reduxjs/toolkit';

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: { items: [], unreadCount: 0 },
  reducers: {
    addNotification: (s, a) => {
      s.items.unshift({ ...a.payload, id: Date.now(), read: false });
      s.unreadCount += 1;
    },
    markAllRead: (s) => {
      s.items = s.items.map((n) => ({ ...n, read: true }));
      s.unreadCount = 0;
    },
    clearNotifications: (s) => { s.items = []; s.unreadCount = 0; },
  },
});

export const { addNotification, markAllRead, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
