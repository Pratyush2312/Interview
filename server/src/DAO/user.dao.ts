import UserModel from "../models/user.model.js";
import type { RegisterUser, User, UserDocument } from "../types/user.type.js";

class UserDao {
    private userModel: typeof UserModel;
    constructor(userModel: typeof UserModel) {
        this.userModel = userModel
    }
    async createUser(user: RegisterUser): Promise<UserDocument> {
        const newUser = await this.userModel.create(user);
        return newUser;
    }
    async findUserByEmail(email: string): Promise<UserDocument | null> { 
        const user = await this.userModel.findOne({ email });
        if (!user) return null;
        return user;
    }
    async findUserById(userId: string): Promise<UserDocument | null>{
        const user = await this.userModel.findById(userId);
        if (!user) return null;
        return user;
    }
}

const UserDaoInstance = new UserDao(UserModel);
export default UserDaoInstance;