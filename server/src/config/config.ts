import dotenv from 'dotenv';
dotenv.config();

export const config = {
    COHERE_API_KEY: process.env.COHERE_API_KEY,
    MONGO_URI: process.env.MONGO_URI,
    ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
    CLIENT_URL: process.env.CLIENT_URL,
    TRANSCRIPTION_URL: process.env.TRANSCRIPTION_URL
}