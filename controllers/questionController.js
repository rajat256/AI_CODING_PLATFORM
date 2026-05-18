const question = require('../models/QuestionSchema');

const addQuestion = async (req,res)=>{
    try{
    const {title,description,topic,platform,status} = req.body;

    const questionData = await question.create({
        title,
        description,
        topic,
        platform,
        status,
        user: req.userId 
    })
    res.status(201).json({message:'Question added successfully', question: questionData})
    }catch(error){
        res.status(500).json({message:'Failed to add question', error: error.message})  
    }}

const getAllQuestions = async (req,res)=>{
    try{
        const questions = await question.find({user:req.userId});
        res.status(200).json({questions})
    }catch(error){
        res.status(500).json({message:'Failed to fetch questions', error: error.message})
    }
}

module.exports = {
    addQuestion,
    getAllQuestions,
}