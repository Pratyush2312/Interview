import { sendResponse } from "../utils/response.util.js";
import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { config } from "../config/config.js";
// { _id: '6b180f29c21638661ac8520a', iat: 1796984636, exp: 1796985536 }
export const authMiddleware = async (req: Request, res: Response,next:NextFunction) => {
    if (!('authorization' in req.headers)) {
        sendResponse(res, 401, 'Request header unavailable');
        return;
    }
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) { 
        sendResponse(res, 401, 'Token not found');
        return;
    }
    const secret = config.ACCESS_TOKEN_SECRET;
    if (!secret) {
        sendResponse(res, 500, 'Access token secret is not configured');
        return;
    }
    const user = jwt.verify(token, secret);
    (req as Request & { user: typeof user }).user = user; // concat user type to request type
    next();
}