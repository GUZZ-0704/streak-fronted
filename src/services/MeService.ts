import type { CheckInResponse } from "../models/CheckIn";
import type { MeSummaryResponse } from "../models/User";
import apiClient from "./interceptors";

export class MeService {
    getSummary(): Promise<MeSummaryResponse> {
        return apiClient.get<MeSummaryResponse>("me/summary/").then(r => r.data);
    }

    checkIn(): Promise<CheckInResponse> {
        return apiClient.post<CheckInResponse>("me/check-in/").then(r => r.data);
    }
}
