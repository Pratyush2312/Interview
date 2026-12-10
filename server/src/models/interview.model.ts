import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    difficulty: {
        enum: ['Beginner', 'Intermediate', 'Advanced'],
        required: true,
        default: 'Beginner'
    },
    type: {
        enum: ['Technical', 'Behavioral', 'HR', 'Mixed'],
        required: true,
        default:'Technical'
    },
    jobDescription: {
        type: String,
        default:null
    }
})

const InterviewModel = mongoose.model('Interview', interviewSchema);
export default InterviewModel;