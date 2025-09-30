import type { UserDetail } from "./User";
import type { ISODate } from "./Util";

export type CheckInResponse = {
    gained_points: number;
    current_streak: number;
    last_login_date: ISODate;
    me: UserDetail;
};