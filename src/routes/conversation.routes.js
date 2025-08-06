
const express = require('express');
const router = express.Router();
const conversationController = require('../controllers/conversation.controller');

const { authMiddleware } = require('../middlewares/auth');


router.post('/', authMiddleware, conversationController.createOrGetConversation);
router.get('/', authMiddleware, conversationController.getUserConversations);
router.get('/:id', authMiddleware, conversationController.getConversationMessages);
router.delete('/:id', authMiddleware, conversationController.deleteConversation);


module.exports = router;


