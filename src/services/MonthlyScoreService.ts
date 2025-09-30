import type { MonthlyScore } from "../models/MonthlyScore";
import type { Paginated } from "../models/Paginated";
import type { RankingItem } from "../models/Ranking";
import apiClient from "./interceptors";

export class MonthlyScoreService {
    listMine(page = 1): Promise<Paginated<MonthlyScore>> {
        return apiClient.get<Paginated<MonthlyScore>>(`monthly-scores/?page=${page}`).then(r => r.data);
    }

    ranking(year: number, month: number): Promise<RankingItem[]> {
        return apiClient
            .get<RankingItem[]>(`monthly-scores/ranking/?year=${year}&month=${month}`)
            .then(r => r.data);
    }
}
