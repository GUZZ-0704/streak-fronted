import type { MonthlyScore } from "./MonthlyScore";
import type { UserPublic } from "./User";

export type RankingItem = MonthlyScore & {
    user_id: number;
    user_detail: Pick<UserPublic, "id" | "username" | "email">;
};