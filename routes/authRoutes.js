const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Validation rules
const registerValidation = [
  body('username')
    .isLength({ min: 3 }).withMessage('Username must be at least 3 characters long')
    .isAlphanumeric().withMessage('Username must contain only letters and numbers'),
  body('email')
    .isEmail().withMessage('Must be a valid email'),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('first_name')
    .notEmpty().withMessage('First name is required'),
  body('last_name')
    .notEmpty().withMessage('Last name is required')
];

const loginValidation = [
  body('username')
    .notEmpty().withMessage('Username is required'),
  body('password')
    .notEmpty().withMessage('Password is required')
];

// Routes
router.get('/register', authMiddleware.redirectIfAuth, authController.showRegister);
router.post('/register', registerValidation, authController.register);
router.get('/login', authMiddleware.redirectIfAuth, authController.showLogin);
router.post('/login', loginValidation, authController.login);
router.get('/logout', authController.logout);

module.exports = router;