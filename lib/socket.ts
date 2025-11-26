import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function initializeSocket() {
  if (socket) return socket;

  socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3005', {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });

  socket.on('connect', () => {
    console.log('Socket connected:', socket?.id);
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected');
  });

  return socket;
}

export function getSocket() {
  return socket;
}

export function subscribeToConversation(conversationId: string, onNewMessage: (message: any) => void) {
  const socket = initializeSocket();
  socket.on(`message:${conversationId}`, onNewMessage);

  return () => {
    socket.off(`message:${conversationId}`, onNewMessage);
  };
}

export function sendMessage(conversationId: string, message: any) {
  const socket = initializeSocket();
  socket.emit('message:send', { conversationId, message });
}

export function subscribeToNotifications(onNotification: (notification: any) => void) {
  const socket = initializeSocket();
  socket.on('notification:new', onNotification);

  return () => {
    socket.off('notification:new', onNotification);
  };
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
