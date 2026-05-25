const express = require('express');
const router = express.Router();
const {addQuestion,getAllQuestions,updateQuestion,deleteQuestion} = require('../controllers/questionController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/add', authMiddleware, addQuestion);
router.get('/all', authMiddleware, getAllQuestions);
router.put('/update/:id', authMiddleware, updateQuestion);
router.delete('/delete/:id', authMiddleware, deleteQuestion);

module.exports = router;