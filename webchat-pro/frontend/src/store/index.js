import { configureStore } from '@reduxjs/toolkit';
import authReducer         from './slices/authSlice';
import chatReducer         from './slices/chatSlice';
import userReducer         from './slices/userSlice';
import notificationReducer from './slices/notificationSlice';

const store = configureStore({
  reducer: {
    auth:          authReducer,
    chat:          chatReducer,
    users:         userReducer,
    notifications: notificationReducer,
  },
});

export default store;
