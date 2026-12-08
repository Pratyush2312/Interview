import type {
    InferSchemaType,
    HydratedDocument
} from "mongoose";

import { userSchema } from "../models/user.model.js";

export type User = InferSchemaType<typeof userSchema>;

export type UserDocument = HydratedDocument<User>;

export type RegisterUser = Pick<
    User,
    "name" | "email" | "password"
>;

export type LoginUser = Pick<
    User,
    "email" | "password"
>;