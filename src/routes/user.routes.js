
const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authMiddleware, requireRole } = require('../middlewares/auth');
const { validateUpdateUser, validateUpdateRole } = require('../middlewares/validation');



// Routes
router.get('/', authMiddleware, userController.getAllUsers);
router.get('/:id', authMiddleware, userController.getUserById);
router.put('/:id', authMiddleware, validateUpdateUser, userController.updateUserProfile);
router.delete('/:id', authMiddleware, requireRole('admin'), userController.deleteUser);
router.get('/:id/status', authMiddleware, userController.getUserStatus);
router.put('/:id/role', authMiddleware, requireRole('admin'), validateUpdateRole, userController.updateUserRole);

module.exports = router;
