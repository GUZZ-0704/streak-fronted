import type { ISODate, ISODateTime } from "./Util";

export type LoginEvent = {
    id: number;
    login_on: ISODate;
    created_at: ISODateTime;
};