import type { RankingItem } from "../models/Ranking";

const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
export const toLocalInput = (iso?: string | null) => {
    if (!iso) return "";
    const d = new Date(iso);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
export const toIsoZ = (local: string) => {
    if (!local) return null;
    const d = new Date(local);
    return d.toISOString();
};

export const sortRanking = (xs: RankingItem[]) =>
    xs.slice().sort((a, b) => b.points - a.points || a.user_id - b.user_id);

export const toRows = (xs: RankingItem[]) =>
    sortRanking(xs).map((x, i) => ({
        pos: i + 1,
        user: x.user_detail.username,
        points: x.points,
    }));