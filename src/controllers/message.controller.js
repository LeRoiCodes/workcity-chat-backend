const pool = require('../config/db');

exports.sendMessage = async (req, res) => {
  const { conversationId, content } = req.body;
  const senderId = req.user.id;

  try {
    const query =
      'INSERT INTO messages(conversation_id, sender_id, content) VALUES($1, $2, $3) RETURNING *';
    const values = [conversationId, senderId, content];
    const { rows } = await pool.query(query, values);
    const message = rows[0];

    res.status(201).json(message);
  } catch (err) {
    console.error('Failed to send message:', err);
    res.status(500).json({ error: 'Failed to send message' });
  }
};

exports.getMessagesByConversation = async (req, res) => {
  const { id } = req.params;

  try {
    const query =
      'SELECT * FROM messages WHERE conversation_id = $1 ORDER BY created_at ASC';
    const values = [id];
    const { rows } = await pool.query(query, values);
    const messages = rows;

    res.json(messages);
  } catch (err) {
    console.error('Failed to fetch messages:', err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

exports.markAsRead = async (req, res) => {
  const { id } = req.params;

  try {
    const query = 'UPDATE messages SET is_read = true WHERE id = $1';
    const values = [id];
    await pool.query(query, values);

    res.json({ message: 'Message marked as read' });
  } catch (err) {
    console.error('Failed to mark as read:', err);
    res.status(500).json({ error: 'Failed to mark as read' });
  }
};

exports.deleteMessage = async (req, res) => {
  const { id } = req.params;

  try {
    const query = 'DELETE FROM messages WHERE id = $1';
    const values = [id];
    await pool.query(query, values);

    res.json({ message: 'Message deleted' });
  } catch (err) {
    console.error('Failed to delete message:', err);
    res.status(500).json({ error: 'Failed to delete message' });
  }
};
