const question = require('../models/QuestionSchema');

const addQuestion = async (req, res) => {
    try {
        const { title, description, topic, platform, status } = req.body;

        const questionData = await question.create({
            title,
            description,
            topic,
            platform,
            status,
            user: req.userId
        })
        res.status(201).json({ message: 'Question added successfully', question: questionData })
    } catch (error) {
        res.status(500).json({ message: 'Failed to add question', error: error.message })
    }
}

const getAllQuestions = async (req, res) => {
    try {
        const questions = await question.find({ user: req.userId });
        res.status(200).json({ questions })
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch questions', error: error.message })
    }
}

const updateQuestion = async (req, res) => {
  try {

    const question = await Question.findById(
      req.params.id
    );

    if (!question) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    // owner check
    if (
      question.user.toString() !==
      req.user.id
    ) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const updatedQuestion =
      await Question.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json(updatedQuestion);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


const deleteQuestion = async (req, res) => {
  try {

    const question = await Question.findById(
      req.params.id
    );

    if (!question) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    // owner check
    if (
      question.user.toString() !==
      req.user.id
    ) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    await question.deleteOne();

    res.status(200).json({
      message: "Question deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
module.exports = {
    addQuestion,
    getAllQuestions,
    updateQuestion,
    deleteQuestion
}