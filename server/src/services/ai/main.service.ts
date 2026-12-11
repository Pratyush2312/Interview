import { ChatOpenAI } from "@langchain/openai";
import { config } from "../../config/config.js";
import InterviewDaoInstance from "../../DAO/interview.dao.js";
import type { AuthPayload } from "../../types/jwt.type.js";
import { AppError } from "../../utils/appError.util.js";
import { interviewerPrompt } from "../../prompts/interview.prompt.js";
import { AIMessage, HumanMessage, SystemMessage } from "langchain";
import MessageDaoInstance from "../../DAO/message.dao.js";

export const model = new ChatOpenAI({
    apiKey: config.COHERE_API_KEY,
    model: "command-a-plus-05-2026",
    configuration: {
        baseURL: "https://api.cohere.ai/compatibility/v1"
    }
});
export async function* generateInterviewResponse(
    interviewId: string,
    user: AuthPayload,
    content: string
): AsyncGenerator<string> { // First Generic -> yielded values type, Second Generic -> return type, Third Generic -> types of value passed through next
    // Retrieve interview and verify ownership
    const interview = await InterviewDaoInstance.findInterviewById(interviewId, user._id);
    if (!interview) {
        throw new AppError('Interview not found', 404);
    }

    const humanMessage = new HumanMessage(content);
    const systemMessage = new SystemMessage(
        interviewerPrompt(interview)
    );
    // Retrieve conversation history
    const prevMessage = await MessageDaoInstance.getMessagesByInterview(interviewId);
    const history = prevMessage.map(msg => msg.role === 'user' ? new HumanMessage(msg.content) : new AIMessage(msg.content));
    // Construct LangChain messages
    const messages: (SystemMessage | HumanMessage | AIMessage)[] = [systemMessage, ...history, humanMessage];
    // Persist human message
    await MessageDaoInstance.createMessage({
        interview: interview._id,
        content,
        role: 'user',
    });

    // Stream and yield AI tokens
    const aiResponse = await model.stream(messages);
    let aiMsg = "";

    for await (const chunk of aiResponse) {
        aiMsg += chunk.text;
        yield chunk.text;
    }

    // Persist complete AI response
    await MessageDaoInstance.createMessage({
        interview: interview._id,
        role: 'assistant',
        content: aiMsg
    });


}