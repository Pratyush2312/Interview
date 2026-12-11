import type { Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import type { AuthPayload } from '../types/jwt.type.js';

export const socketAuthMiddleware = (
    socket: Socket,
    next: (err?: Error) => void
) => {
    try {
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error('Unauthorized'));
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!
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
        next(new Error('Invalid or expired token'));
    }
};