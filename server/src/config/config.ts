import dotenv from 'dotenv';
dotenv.config();

export const config = {
    COHERE_API_KEY: process.env.COHERE_API_KEY,
    MONGO_URI:process.env.MONGO_URI
}