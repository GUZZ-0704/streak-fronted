import type { LoginEvent } from "../models/LoginEvent";
import type { Paginated } from "../models/Paginated";
import apiClient from "./interceptors";

export class LoginEventService {
    listMine(page = 1): Promise<Paginated<LoginEvent>> {
        return apiClient.get<Paginated<LoginEvent>>(`login-events/?page=${page}`).then(r => r.data);
    }
}
