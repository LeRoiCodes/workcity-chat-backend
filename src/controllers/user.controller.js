const pool = require('../config/db');

// GET /users
const getAllUsers = async (req, res) => {
  try {
    // const result = await pool.query('SELECT * FROM users');
    // const result = await pool.query('SELECT id, username, first_name, last_name, role, email, created_at, updated_at FROM users');
    const result = await pool.query(`
      SELECT 
        id, 
        username, 
        email, 
        role, 
        first_name, 
        last_name, 
        avatar, 
        is_online, 
        last_seen, 
        socket_id, 
        created_at, 
        updated_at
      FROM users
    `);
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

// GET /users/:id
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    // const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    const result = await pool.query(`
      SELECT 
        id, 
        username, 
        email, 
        role, 
        first_name, 
        last_name, 
        avatar, 
        is_online, 
        last_seen, 
        socket_id, 
        created_at, 
        updated_at
      FROM users WHERE id = $1
    `, [id]);
    if (!result.rows.length) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
};

// PUT /users/:id
const updateUserProfile = async (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, username } = req.body;

  try {
    const result = await pool.query(
      'UPDATE users SET first_name = $1, last_name = $2, username = $3 WHERE id = $4 RETURNING *',
      [firstName, lastName, username, id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update user' });
  }
};

// DELETE /users/:id
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    if (!result.rows.length) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
};

// GET /users/:id/status
const getUserStatus = async (req, res) => {
  try {
    // This would normally check Redis or in-memory store tied to Socket.IO
    res.status(200).json({ userId: req.params.id, status: 'online' }); // dummy
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve status' });
  }
};

// PUT /users/:id/role
const updateUserRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  try {
    const result = await pool.query(
      'UPDATE users SET role = $1 WHERE id = $2 RETURNING *',
      [role, id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ message: 'Role updated', user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update role' });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUserProfile,
  deleteUser,
  getUserStatus,
  updateUserRole
};
