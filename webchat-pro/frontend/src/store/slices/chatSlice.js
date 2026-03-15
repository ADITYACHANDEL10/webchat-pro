import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchConversations = createAsyncThunk('chat/fetchConversations', async (_, { rejectWithValue }) => {
  try { const { data } = await api.get('/conversations'); return data; }
  catch (e) { return rejectWithValue(e.response?.data?.message); }
});

export const fetchMessages = createAsyncThunk('chat/fetchMessages', async (userId, { rejectWithValue }) => {
  try { const { data } = await api.get(`/messages/${userId}`); return data; }
  catch (e) { return rejectWithValue(e.response?.data?.message); }
});

export const sendMessage = createAsyncThunk('chat/sendMessage', async (payload, { rejectWithValue }) => {
  try { const { data } = await api.post('/messages', payload); return data; }
  catch (e) { return rejectWithValue(e.response?.data?.message); }
});

export const deleteMessage = createAsyncThunk('chat/deleteMessage', async (id, { rejectWithValue }) => {
  try { await api.delete(`/messages/${id}`); return id; }
  catch (e) { return rejectWithValue(e.response?.data?.message); }
});

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    conversations: [],
    messages: [],
    activeUser: null,
    loading: false,
    msgLoading: false,
    typingUsers: [],
    onlineUsers: [],
  },
  reducers: {
    setActiveUser:  (s, a) => { s.activeUser = a.payload; },
    socketMsgNew:   (s, a) => { if (s.activeUser?._id === a.payload.senderId) s.messages.push(a.payload); },
    socketTyping:   (s, a) => { if (!s.typingUsers.includes(a.payload.senderId)) s.typingUsers.push(a.payload.senderId); },
    socketTypingStop:(s, a) => { s.typingUsers = s.typingUsers.filter((id) => id !== a.payload.senderId); },
    setOnlineUsers: (s, a) => { s.onlineUsers = a.payload; },
    clearMessages:  (s)    => { s.messages = []; },
  },
  extraReducers: (b) => {
    b
      .addCase(fetchConversations.pending,   (s) => { s.loading = true; })
      .addCase(fetchConversations.fulfilled, (s, a) => { s.loading = false; s.conversations = a.payload; })
      .addCase(fetchConversations.rejected,  (s) => { s.loading = false; })
      .addCase(fetchMessages.pending,   (s) => { s.msgLoading = true; s.messages = []; })
      .addCase(fetchMessages.fulfilled, (s, a) => { s.msgLoading = false; s.messages = a.payload; })
      .addCase(fetchMessages.rejected,  (s) => { s.msgLoading = false; })
      .addCase(sendMessage.fulfilled,   (s, a) => { s.messages.push(a.payload); })
      .addCase(deleteMessage.fulfilled, (s, a) => { s.messages = s.messages.filter((m) => m._id !== a.payload); });
  },
});

export const { setActiveUser, socketMsgNew, socketTyping, socketTypingStop, setOnlineUsers, clearMessages } = chatSlice.actions;
export default chatSlice.reducer;
