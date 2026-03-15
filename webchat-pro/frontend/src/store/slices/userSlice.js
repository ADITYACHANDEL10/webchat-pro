import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchUsers = createAsyncThunk('users/fetchAll', async (_, { rejectWithValue }) => {
  try { const { data } = await api.get('/users'); return data; }
  catch (e) { return rejectWithValue(e.response?.data?.message); }
});

export const searchUsers = createAsyncThunk('users/search', async (q, { rejectWithValue }) => {
  try { const { data } = await api.get(`/users/search?q=${q}`); return data; }
  catch (e) { return rejectWithValue(e.response?.data?.message); }
});

const userSlice = createSlice({
  name: 'users',
  initialState: { items: [], searchResults: [], loading: false },
  reducers: { clearSearch: (s) => { s.searchResults = []; } },
  extraReducers: (b) => {
    b
      .addCase(fetchUsers.pending,    (s) => { s.loading = true; })
      .addCase(fetchUsers.fulfilled,  (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(fetchUsers.rejected,   (s) => { s.loading = false; })
      .addCase(searchUsers.fulfilled, (s, a) => { s.searchResults = a.payload; });
  },
});

export const { clearSearch } = userSlice.actions;
export default userSlice.reducer;
