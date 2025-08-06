const express = require('express');
const router = express.Router();
const msgCtrl = require('../controllers/message.controller');
const { authMiddleware } = require('../middlewares/auth');



router.post('/', authMiddleware, msgCtrl.sendMessage);
router.get('/conversation/:id', authMiddleware, msgCtrl.getMessagesByConversation);
router.put('/:id/read', authMiddleware, msgCtrl.markAsRead);
router.delete('/:id', authMiddleware, msgCtrl.deleteMessage);

module.exports = router;
