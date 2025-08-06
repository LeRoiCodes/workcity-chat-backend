const express = require('express');
const router = express.Router();

const {
  signup,
  login,
  getMe,
  refreshToken,
  logout
} = require('../controllers/auth.controller');

const { validateSignup, validateLogin } = require('../middlewares/validation');
const { authMiddleware } = require('../middlewares/auth');

router.post('/signup', validateSignup, signup);
router.post('/login', validateLogin, login);
router.get('/me', authMiddleware, getMe);
router.post('/refresh', authMiddleware, refreshToken);
router.post('/logout', authMiddleware, logout);

module.exports = router;
