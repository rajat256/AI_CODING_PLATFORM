const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    topic:{
        type:String,
        required:true
    },
    platform:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['Solved','Unsolved','Attempted'],
        default:'Unsolved'
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    timestamps: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model('Question', questionSchema);