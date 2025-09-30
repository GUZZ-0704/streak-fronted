import type { UserPublic } from "./User";
import type { ISODateTime } from "./Util";

export type SystemTime = {
    id: number;
    is_active: boolean;
    simulated_now: ISODateTime | null;
    timezone: string;
    updated_by?: UserPublic;
    updated_at: ISODateTime;
};