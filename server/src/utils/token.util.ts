import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';
import type { ObjectIdSchemaDefinition } from 'mongoose';

export const generateTokens = async (userId: ObjectIdSchemaDefinition) => {
    if (!config.ACCESS_TOKEN_SECRET || !config.REFRESH_TOKEN_SECRET)
        throw new Error("Token Secrets are required")
    const accessToken = jwt.sign({ _id: userId }, config.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ _id: userId }, config.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken };
}