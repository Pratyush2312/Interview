import type { JwtPayload } from "jsonwebtoken";

export interface AuthPayload extends JwtPayload {
    _id: string;
}