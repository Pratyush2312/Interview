import mongoose from "mongoose";

export const interviewMessageSchema = new mongoose.Schema(
    {
        interview: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Interview",
            required: true,
            index: true,
        },
        role: {
            type: String,
            enum: ["user", "assistant"],
            required: true,
        },
        content: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const InterviewMessageModel = mongoose.model(
    "InterviewMessage",
    interviewMessageSchema
);

export default InterviewMessageModel;