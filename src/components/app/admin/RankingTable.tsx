import { toRows } from "../../../fp/Mappers";
import type { RankingItem } from "../../../models/Ranking";
import { Card } from "../../Card";




export function RankingTable({ items }: { items: RankingItem[] }) {
    const rows = toRows(items);
    return (
        <Card title="🏆 Monthly Ranking">
            {rows.length === 0 ? (
                <p className="text-gray-600">No data for selected month.</p>
            ) : (
                <div className="overflow-x-auto rounded-2xl border">
                    <table className="min-w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 text-left">#</th>
                                <th className="px-4 py-2 text-left">User</th>
                                <th className="px-4 py-2 text-right">Points</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((r) => (
                                <tr key={r.pos} className="odd:bg-white even:bg-gray-50">
                                    <td className="px-4 py-2">{r.pos}</td>
                                    <td className="px-4 py-2">{r.user}</td>
                                    <td className="px-4 py-2 text-right">{r.points}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </Card>
    );
}
