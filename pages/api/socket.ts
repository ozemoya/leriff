import { Server as HTTPServer } from 'http';
import { NextApiRequest, NextApiResponse } from 'next';
import { Server as SocketIOServer } from 'socket.io';

interface NextApiResponseWithSocket extends NextApiResponse {
  socket: any;
  server: HTTPServer & { io?: SocketIOServer };
}

const activeConnections = new Map<string, Set<string>>();

export default function handler(
  req: NextApiRequest,
  res: NextApiResponseWithSocket
) {
  if (!res.socket.server.io) {
    console.log('Initializing Socket.IO server...');

    const io = new SocketIOServer(res.socket.server, {
      path: '/api/socket',
      cors: {
        origin: '*',
        methods: ['GET', 'POST'],
      },
    });

    io.on('connection', (socket) => {
      console.log(`Socket connected: ${socket.id}`);

      socket.on('join:conversation', (conversationId: string) => {
        socket.join(`conversation:${conversationId}`);

        // Track active connections
        if (!activeConnections.has(conversationId)) {
          activeConnections.set(conversationId, new Set());
        }
        activeConnections.get(conversationId)?.add(socket.id);

        console.log(`Socket ${socket.id} joined conversation ${conversationId}`);
      });

      socket.on('message:send', (data: { conversationId: string; message: any }) => {
        const { conversationId, message } = data;
        io.to(`conversation:${conversationId}`).emit(`message:${conversationId}`, {
          ...message,
          timestamp: new Date().toISOString(),
          socketId: socket.id,
        });
      });

      socket.on('typing', (data: { conversationId: string; isTyping: boolean }) => {
        const { conversationId, isTyping } = data;
        socket.broadcast.to(`conversation:${conversationId}`).emit('user:typing', {
          conversationId,
          isTyping,
          user: socket.id,
        });
      });

      socket.on('disconnect', () => {
        // Clean up active connections
        for (const [conversationId, sockets] of activeConnections.entries()) {
          if (sockets.has(socket.id)) {
            sockets.delete(socket.id);
            if (sockets.size === 0) {
              activeConnections.delete(conversationId);
            }
          }
        }
        console.log(`Socket ${socket.id} disconnected`);
      });
    });

    res.socket.server.io = io;
  }

  res.status(200).json({ ok: true });
}
