const db = require('../config/db');

exports.createOrGetConversation = async (req, res) => {
  const { recipientId } = req.body;
  const userId = req.user.id;

  try {
    // Check for an existing conversation
    const existingQuery = `
      SELECT * FROM conversations
      WHERE (user1_id = $1 AND user2_id = $2)
      OR (user1_id = $2 AND user2_id = $1)
    `;
    const existingValues = [userId, recipientId];
    const { rows: existingRows } = await pool.query(
      existingQuery,
      existingValues
    );
    const existing = existingRows[0];

    if (existing) {
      return res.json(existing);
    }

    // If no conversation exists, create a new one
    const newConvoQuery = `
      INSERT INTO conversations(user1_id, user2_id)
      VALUES($1, $2)
      RETURNING *
    `;
    const newConvoValues = [userId, recipientId];
    const { rows: newConvoRows } = await pool.query(
      newConvoQuery,
      newConvoValues
    );
    const newConvo = newConvoRows[0];

    res.status(201).json(newConvo);
  } catch (err) {
    console.error('Failed to start conversation:', err);
    res.status(500).json({ error: 'Failed to start conversation' });
  }
};

exports.getUserConversations = async (req, res) => {
  const userId = req.user.id;

  try {
    const query = `
      SELECT * FROM conversations
      WHERE user1_id = $1 OR user2_id = $1
      ORDER BY created_at DESC
    `;
    const values = [userId];
    const { rows } = await pool.query(query, values);
    const conversations = rows;

    res.json(conversations);
  } catch (err) {
    console.error('Failed to fetch conversations:', err);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
};

exports.getConversationMessages = async (req, res) => {
  const conversationId = req.params.id;

  try {
    const query = `
      SELECT * FROM messages
      WHERE conversation_id = $1
      ORDER BY created_at ASC
    `;
    const values = [conversationId];
    const { rows } = await pool.query(query, values);
    const messages = rows;

    res.json(messages);
  } catch (err) {
    console.error('Failed to fetch messages:', err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

exports.deleteConversation = async (req, res) => {
  const { id } = req.params;

  try {
    const query = 'DELETE FROM conversations WHERE id = $1';
    const values = [id];
    await pool.query(query, values);

    res.json({ message: 'Conversation deleted' });
  } catch (err) {
    console.error('Failed to delete conversation:', err);
    res.status(500).json({ error: 'Failed to delete conversation' });
  }
};