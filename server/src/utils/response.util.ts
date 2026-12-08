import type { Response } from "express";

export function sendResponse(res: Response, statusCode: number, message: string, data?: unknown) {
    res.status(statusCode).json({
        message,
        data
    })
}