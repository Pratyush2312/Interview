import type { Request, Response } from 'express';
import type { LoginUser, RegisterUser } from '../types/user.type.js';
import UserDaoInstance from '../DAO/user.dao.js';
import { sendResponse } from '../utils/response.util.js';
import bcrypt from 'bcryptjs';
import { generateTokens } from '../utils/token.util.js';
import type { AuthPayload } from '../types/jwt.type.js';
import jwt from 'jsonwebtoken';
export const handleRegister = async (req: Request<{}, {}, RegisterUser>, res: Response) => {
    const { name, email, password } = req.body;
    const existingUser = await UserDaoInstance.findUserByEmail(email);
    if (existingUser) {
        sendResponse(res, 409, 'User already registered');
        return;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await UserDaoInstance.createUser({ name, email, password: hashedPassword });
    sendResponse(res, 201, 'User Registered', newUser);
}

export const handleLogin = async (req: Request<{}, {}, LoginUser>, res: Response) => {
    const { email, password } = req.body;
    const user = await UserDaoInstance.findUserByEmail(email);
    if (!user) {
        sendResponse(res, 401, 'User not registered');
        return;
    }
    const isValid = await bcrypt.compare(password, user?.password);
    if (!isValid) {
        sendResponse(res, 401, 'Invalid Credentials');
        return;
    }

    const { accessToken, refreshToken } = await generateTokens(user._id);
    user.refreshToken = await bcrypt.hash(refreshToken, 10);
    await user.save();
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none'
    });
    sendResponse(res, 200, 'User Logged In', { user, accessToken });
}

export const getMe = async (req: Request, res: Response) => {
    if (!('user' in req) || !req.user) {
        sendResponse(res, 401, 'User not authenticated');
        return;
    }

    const { _id } = req.user as AuthPayload;

    const user = await UserDaoInstance.findUserById(_id);

    if (!user) {
        sendResponse(res, 404, 'User not found');
        return;
    }

    sendResponse(res, 200, 'User fetched successfully', {
        _id: user._id,
        name: user.name,
        email: user.email,
    });
};

export const refreshTokens = async (
    req: Request,
    res: Response
) => {
    const token = req.cookies?.refreshToken;

    if (!token) {
        sendResponse(res, 401, 'Refresh token not found');
        return;
    }

    let decoded: AuthPayload;

    try {
        decoded = jwt.verify(
            token,
            process.env.REFRESH_TOKEN_SECRET!
        ) as AuthPayload;
    } catch {
        sendResponse(res, 401, 'Invalid or expired refresh token');
        return;
    }

    if (typeof decoded?._id !== 'string') {
        sendResponse(res, 401, 'Invalid token payload');
        return;
    }

    const user = await UserDaoInstance.findUserById(decoded._id);

    if (!user || !user.refreshToken) {
        sendResponse(res, 401, 'Invalid session');
        return;
    }

    const isValid = await bcrypt.compare(
        token,
        user.refreshToken
    );

    if (!isValid) {
        sendResponse(res, 401, 'Invalid refresh token');
        return;
    }

    const { accessToken, refreshToken } = await generateTokens(
        user._id
    );

    user.refreshToken = await bcrypt.hash(refreshToken, 10);

    await user.save();

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'none'
    });

    sendResponse(res, 200, 'Token refreshed successfully', {
        accessToken
    });
};