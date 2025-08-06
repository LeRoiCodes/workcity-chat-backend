const pool = require('./db');


const setupSocket = (io) => {
  io.on('connection', (socket) => {
  console.log(`✅ Socket connected: ${socket.id}`);

  socket.on('join:conversation', ({ conversationId }) => {
    socket.join(conversationId);
  });

  socket.on('message:send', async ({ conversationId, senderId, content }) => {
    try {
      const result = await pool.query(
        `INSERT INTO messages (conversation_id, sender_id, content)
         VALUES ($1, $2, $3) RETURNING *`,
        [conversationId, senderId, content]
      );

      const message = result.rows[0];
      io.to(conversationId).emit('message:receive', { conversationId, message });
    } catch (err) {
      console.error('Error saving message:', err);
    }
  });

  socket.on('message:read', async ({ messageId, conversationId }) => {
    try {
      await pool.query(`UPDATE messages SET is_read = true WHERE id = $1`, [messageId]);
      io.to(conversationId).emit('message:read', { messageId, conversationId });
    } catch (err) {
      console.error('Error marking message as read:', err);
    }
  });

  socket.on('typing:start', ({ conversationId, userId }) => {
    socket.to(conversationId).emit('typing:start', { conversationId, userId });
  });

  socket.on('typing:stop', ({ conversationId, userId }) => {
    socket.to(conversationId).emit('typing:stop', { conversationId, userId });
  });

  socket.on('disconnect', () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
});
};



module.exports = setupSocket;