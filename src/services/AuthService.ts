import axios from "axios";
import apiClient, { JWT_CREATE } from "./interceptors";
import { TokenStorage, type JwtPair } from "./tokenStorage";
import type { MeSummaryResponse } from "../models/User";
import type { RegisterRequest } from "../models/dto/RegisterRequest";
import type { LoginRequest } from "../models/dto/LoginRequest";

export class AuthService {
    async login(body: LoginRequest): Promise<MeSummaryResponse> {
        const pair = await axios.post<JwtPair>(JWT_CREATE, body).then(r => r.data);
        TokenStorage.setTokens(pair);
        return this.me();
    }

    async me(): Promise<MeSummaryResponse> {
        return apiClient.get<MeSummaryResponse>("me/summary/").then(r => r.data);
    }

    async register(body: RegisterRequest): Promise<{ id: number; username: string; email: string }> {
        return apiClient.post("register/", body).then(r => r.data);
    }

    logout() { TokenStorage.clear(); }
}
