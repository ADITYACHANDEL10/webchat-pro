import { io } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

const socket = io(SOCKET_URL, { autoConnect: false });

export const connectSocket = (userId) => {
  socket.connect();
  socket.emit('user:online', userId);
};

export const disconnectSocket = () => socket.disconnect();

export default socket;
