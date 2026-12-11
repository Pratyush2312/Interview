import type { Request, Response } from 'express';
import { generateInterviewResponse, model } from '../services/ai/main.service.js';
import { AIMessage, HumanMessage, SystemMessage } from 'langchain';
import { sendResponse } from '../utils/response.util.js';
import InterviewDaoInstance from '../DAO/interview.dao.js';
import type { AuthPayload } from './../types/jwt.type.js';
import mongoose from 'mongoose';
import MessageDaoInstance from '../DAO/message.dao.js';
import { interviewerPrompt } from './../prompts/interview.prompt.js';
import type { CreateInterview } from '../types/interview.type.js';


export const createInterview = async (req: Request<{}, {}, CreateInterview>, res: Response) => {
    const { role, type, duration, difficulty, jobDescription } = req.body;
    if (!('user' in req) || !req.user) {
        sendResponse(res, 401, 'User not authenticated');
        return;
    }
    const user = req.user as AuthPayload;
    const interview = await InterviewDaoInstance.createInterview({ role, difficulty, duration, type, user: new mongoose.Types.ObjectId(user._id), jobDescription });
    sendResponse(res, 201, 'Interview Created', interview);
}

export const handleInterview = async (req: Request<{ interviewId: string }, {}, { content: string }>, res: Response) => {
    const { content } = req.body;
    const { interviewId } = req.params;
    if (!('user' in req) || !req.user) {
        sendResponse(res, 401, 'User not authenticated');
        return;
    }
    if (!interviewId) {
        sendResponse(res, 400, 'Interview Id unavailabe')
        return;
    }
    const user = req.user as AuthPayload;

    // Setting headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    
    try {
        const aiResponse = generateInterviewResponse(
            interviewId,
            user,
            content
        );
        for await (const chunk of aiResponse) {
            res.write(
                `data: ${JSON.stringify({ chunk })}\n\n`
            );
        }
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
    } catch (error) {
        console.error(error);

        res.write(
            `data: ${JSON.stringify({ error: 'Generation failed' })}\n\n`
        );
    } finally {
        res.end();
    }
}