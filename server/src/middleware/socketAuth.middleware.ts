import type { Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import type { AuthPayload } from '../types/jwt.type.js';
import { config } from '../config/config.js';

export const socketAuthMiddleware = (
    socket: Socket,
    next: (err?: Error) => void
) => {
    try {
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error('Unauthorized'));
        }
        const secret = config.ACCESS_TOKEN_SECRET;
        if (!secret) { 
            return next(new Error('Jwt secret is required!'));
        }
        const decoded = jwt.verify(
            token,
           secret
        ) as AuthPayload;

        if (
            typeof decoded === 'string' ||
            typeof decoded._id !== 'string'
        ) {
            return next(new Error('Invalid token payload'));
        }

        socket.data.user = decoded;

        next();
    } catch (error) {
        console.error("Socket authentication error:", error);
        next(new Error("Invalid or expired token"));
        next(new Error('Invalid or expired token'));
    }
};