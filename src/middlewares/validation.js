// validators/authValidators.js
const { body, validationResult, param } = require('express-validator');

// Common validation handler
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array().map(error => ({
        field: error.path,
        message: error.msg,
        value: error.value
      }))
    });
  }
  next();
};

// Signup validation
const validateSignup = [
  body('username')
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),

  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),

  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),

  body('firstName')
    .trim()
    .escape()
    .isLength({ min: 1, max: 50 })
    .withMessage('First name is required and cannot exceed 50 characters'),

  body('lastName')
    .trim()
    .escape()
    .isLength({ min: 1, max: 50 })
    .withMessage('Last name is required and cannot exceed 50 characters'),

  body('role')
    .optional()
    .isIn(['admin', 'agent', 'customer', 'designer', 'merchant'])
    .withMessage('Invalid role specified'),

  validateRequest
];

// Login validation
const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),

  body('password')
    .isLength({ min: 1 })
    .withMessage('Password is required'),

  validateRequest
];

// //Get user by id validation
// const validateUserIdParam = [
//   param('id')
//     .isUUID()
//     .withMessage('Invalid user ID'),
//   validateRequest
// ];

//Update User validation
const validateUpdateUser = [
  body('firstName')
    .optional()
    .isLength({ min: 1, max: 50 })
    .withMessage('First name must be between 1 and 50 characters')
    .trim(),

  body('lastName')
    .optional()
    .isLength({ min: 1, max: 50 })
    .withMessage('Last name must be between 1 and 50 characters')
    .trim(),

  body('username')
    .optional()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),

  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),

  validateRequest
];

//Update user role
const validateUpdateRole = [
  body('role')
    .isIn(['admin', 'agent', 'customer', 'designer', 'merchant'])
    .withMessage('Invalid role specified'),

  validateRequest
];

//User status check validation
// const validateStatusCheck = [
//   param('id')
//     .isUUID()
//     .withMessage('Invalid user ID'),
//   validateRequest
// ];





module.exports = {
  validateSignup,
  validateLogin,
//   validateUserIdParam,
  validateUpdateUser,
  validateUpdateRole,
//   validateStatusCheck,
  
};
