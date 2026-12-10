import type { Request, Response } from 'express';
import type { LoginUser, RegisterUser } from '../types/user.type.js';
import UserDaoInstance from '../DAO/user.dao.js';
import { sendResponse } from '../utils/response.util.js';
import bcrypt from 'bcryptjs';
import { generateTokens } from '../utils/token.util.js';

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