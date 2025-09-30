import type { RankingItem } from "../../models/Ranking";

export function MonthlyRankingList({ items }: { items: RankingItem[] }) {
    if (!items.length) return <p className="text-gray-600">No data for this month.</p>;

    return (
        <ul className="divide-y rounded-2xl border bg-white">
            {items.map((r, i) => (
                <li key={`${r.user_id}-${i}`} className="p-3 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                        <span className="inline-block w-6 text-right">{i + 1}</span>
                        <span>{r.user_detail.username}</span>
                    </span>
                    <span className="font-semibold">{r.points}</span>
                </li>
            ))}
        </ul>
    );
}
