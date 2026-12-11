import InterviewMessageModel from "../models/interviewMessage.model.js";
import type { CreateInterviewMessage, InterviewMessage, InterviewMessageDocument } from "../types/interview.type.js";
import { sendResponse } from "../utils/response.util.js";

class MessageDao {
    private messageModel: typeof InterviewMessageModel
    constructor(messageModel: typeof InterviewMessageModel) {
        this.messageModel = messageModel;
    }
    async createMessage(message: CreateInterviewMessage): Promise<InterviewMessageDocument> {
        const newMessage = await this.messageModel.create(message);
        return newMessage;
    }
    async getMessagesByInterview(interviewId: string): Promise<InterviewMessageDocument[] | []> {
        const messages = await this.messageModel.find({ interview: interviewId }).sort();
        if (!messages) return [];
        return messages;
    }
}

const MessageDaoInstance = new MessageDao(InterviewMessageModel);
export default MessageDaoInstance;