const express = require('express');
const { login, register, verifyOtp, resetPassword } = require('../controllers/authController');
const { validateRequest } = require('../middleware/validator');

const router = express.Router();

// Register new user
router.post('/register', validateRequest('register'), register);

// Login user
router.post('/login', validateRequest('login'), login);

// Verify OTP
router.post('/verify-otp', validateRequest('verifyOtp'), verifyOtp);

// Reset password
router.post('/reset-password', validateRequest('resetPassword'), resetPassword);

module.exports = router;
