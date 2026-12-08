import { ChatOpenAI } from "@langchain/openai";
import { config } from "../../config/config.js";

export const model = new ChatOpenAI({
    apiKey: config.COHERE_API_KEY,
    model: "command-a-plus-05-2026",
    configuration: {
        baseURL: "https://api.cohere.ai/compatibility/v1"
    }
});