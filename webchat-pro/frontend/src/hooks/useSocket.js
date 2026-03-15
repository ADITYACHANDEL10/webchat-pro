import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import socket, { connectSocket, disconnectSocket } from '../utils/socket';
import { socketMsgNew, socketTyping, socketTypingStop, setOnlineUsers } from '../store/slices/chatSlice';
import { addNotification } from '../store/slices/notificationSlice';

const useSocket = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);

  useEffect(() => {
    if (!user) return;
    connectSocket(user._id);

    socket.on('message:receive', (msg) => {
      dispatch(socketMsgNew(msg));
    });
    socket.on('notification:new', (data) => {
      dispatch(addNotification({
        type: 'message',
        text: `${data.senderName}: ${data.message}`,
        senderId: data.senderId,
      }));
    });
    socket.on('user:typing',      (data) => dispatch(socketTyping(data)));
    socket.on('user:typing-stop', (data) => dispatch(socketTypingStop(data)));
    socket.on('users:online',     (ids)  => dispatch(setOnlineUsers(ids)));

    return () => {
      socket.off('message:receive');
      socket.off('notification:new');
      socket.off('user:typing');
      socket.off('user:typing-stop');
      socket.off('users:online');
      disconnectSocket();
    };
  }, [user, dispatch]);
};

export default useSocket;
