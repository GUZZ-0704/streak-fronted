import type { Paginated } from "../models/Paginated";
import type { SystemTime } from "../models/SystemTime";
import apiClient from "./interceptors";

export class SystemTimeService {
    list(): Promise<Paginated<SystemTime>> {
        return apiClient.get<Paginated<SystemTime>>("system-time/").then(r => r.data);
    }

    setNow(payload: { is_active: boolean; simulated_now?: string | null; timezone?: string }) {
        return apiClient.post<SystemTime>("system-time/set-now/", payload).then(r => r.data);
    }
}
