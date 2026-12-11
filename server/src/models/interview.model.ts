import mongoose from "mongoose";

export const interviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    role: {
        type: String,
        required:true
    },
    duration: {
        type: Number,
        required: true
    },
    difficulty: {
        type:String,
        enum: ['Beginner', 'Intermediate', 'Advanced'],
        required: true,
        default: 'Beginner'
    },
    type: {
        type:String,
        enum: ['Technical', 'Behavioral', 'HR', 'Mixed'],
        required: true,
        default:'Technical'
    },
    jobDescription: {
        type: String,
        default:null
    }
}, {timestamps:true})

const InterviewModel = mongoose.model('Interview', interviewSchema);
export default InterviewModel;