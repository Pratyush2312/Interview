import type { Request, Response } from 'express';
import { model } from '../services/ai/main.service.js';
import { AIMessage, HumanMessage, SystemMessage } from 'langchain';
export const handleInterview = async (req: Request, res: Response) => {
    const { content } = req.body;

    const humanMessage = new HumanMessage(content);
    const systemMessage = new SystemMessage(`
            - You are a professional AI interviewer.
            - Ask job domain specific questions 
            - You have to take the interview in real time 
            - Ask questions from the candidate and wait for them to answer
            `)
    const messages: (SystemMessage | HumanMessage | AIMessage)[] = [systemMessage, humanMessage];
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    const aiResponse = await model.stream(messages);
    let aiMsg = "";
    for await (const chunk of aiResponse) {
        res.write(`data:${JSON.stringify({ chunk: chunk.text })}\n\n`);
        aiMsg = aiMsg.concat(chunk.text);
    }
    messages.push(new AIMessage(aiMsg));

}