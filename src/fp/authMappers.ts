import type { LoginRequest } from "../models/dto/LoginRequest";
import type { RegisterRequest } from "../models/dto/RegisterRequest";


export type LoginFormData = { username: string; password: string };
export type RegisterFormData = {
    username: string;
    email: string;
    password: string;
    password2?: string;
};

export const toLoginDTO = (f: LoginFormData): LoginRequest => ({
    username: f.username.trim(),
    password: f.password,
});

export const toRegisterDTO = (f: RegisterFormData): RegisterRequest => ({
    username: f.username.trim(),
    email: f.email.trim(),
    password: f.password,
    password2: f.password2,
});
