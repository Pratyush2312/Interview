import InterviewModel from "../models/interview.model.js";
import type { CreateInterview, InterviewDocument } from "../types/interview.type.js";

class InterviewDao {
    private interviewModel: typeof InterviewModel;
    constructor(interviewModel: typeof InterviewModel) {
        this.interviewModel = interviewModel;
    }
    async createInterview(interview: CreateInterview): Promise<InterviewDocument> {
        const newInterview = await this.interviewModel.create(interview);
        return newInterview;
    }
    async findInterviewById(interviewId: string, userId: string): Promise<InterviewDocument | null> {
        const interview = await this.interviewModel.findOne({
            _id: interviewId,
            user: userId
        });
        if (!interview) return null;
        return interview;
    }

}

const InterviewDaoInstance = new InterviewDao(InterviewModel);
export default InterviewDaoInstance;