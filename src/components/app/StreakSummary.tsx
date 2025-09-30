import type { MeSummaryResponse } from "../../models/User";
import { KpiCard } from "./KpiCard";

const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

const pointsFor = (me: MeSummaryResponse, year: number, month: number) =>
    me.monthly_scores_detalle.find((s) => s.year === year && s.month === month)?.points ?? 0;

export function StreakSummary({
    me,
    year,
    month,
}: {
    me: MeSummaryResponse;
    year?: number;
    month?: number;
}) {
    const d = new Date();
    const y = year ?? d.getUTCFullYear();
    const m = month ?? d.getUTCMonth() + 1;
    const points = pointsFor(me, y, m);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <KpiCard label="Current streak" value={`${me.current_streak} 🔥`} subtitle="Days in a row" />
            <KpiCard label="Last check-in" value={me.last_login_date ? new Date(me.last_login_date).toLocaleDateString() : "—"} />
            <KpiCard label="Points this month" value={points} subtitle={`${pad(m)}/${y}`} />
        </div>
    );
}
