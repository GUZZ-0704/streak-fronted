import type { LoginEvent } from "./LoginEvent";
import type { MonthlyScore } from "./MonthlyScore";
import type { ISODate } from "./Util";

export type UserPublic = {
    id: number;
    username: string;
    email: string;
    role: "admin" | "user";
    current_streak: number;
    last_login_date: ISODate | null;
};

export type UserDetail = UserPublic & {
    login_events: number[];
    login_events_detalle: LoginEvent[];
    monthly_scores: number[];
    monthly_scores_detalle: MonthlyScore[];
};

export type MeSummaryResponse = UserDetail;