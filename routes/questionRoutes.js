const express = require('express');
const router = express.Router();
const {addQuestion,getAllQuestions} = require('../controllers/questionController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/add', authMiddleware, addQuestion);
router.get('/all', authMiddleware, getAllQuestions);

module.exports = router;