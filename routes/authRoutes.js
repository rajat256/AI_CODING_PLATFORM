const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { registerUser, LoginUser,getProfile } = require('../controllers/authController');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', LoginUser);
router.get('/profile', authMiddleware, getProfile);

module.exports = router;