import type { Request, Response } from 'express';
import type { RegisterUser } from '../types/user.type.js';
import UserDaoInstance from '../DAO/user.dao.js';
import { sendResponse } from '../utils/response.util.js';
import bcrypt from 'bcryptjs';
export const handleRegister = async (req: Request<{}, {}, RegisterUser>, res: Response) => {
    const { name, email, password } = req.body;
    const existingUser = await UserDaoInstance.findUserByEmail(email);
    if (existingUser) {
        sendResponse(res, 409, 'User already registered');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await UserDaoInstance.createUser({ name, email, password: hashedPassword });
    sendResponse(res, 201, 'User Registered', newUser);
}