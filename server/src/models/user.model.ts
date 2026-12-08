import { Schema, model } from "mongoose";

export const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        refreshToken: {
            type: String,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const UserModel = model("User", userSchema);

export default UserModel;