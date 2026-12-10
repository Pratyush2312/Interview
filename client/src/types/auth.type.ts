export type LoginUser = {
    email: string;
    password: string;
};

export type RegisterUser = LoginUser & {
    name: string;
};

export type User = {
    _id: string;
    name: string;
    email: string;
    createdAt: string;
    updatedAt: string;
};

export type AuthUser = {
    user?: User,
    accessToken?:string
}