import { useEffect, useMemo, useState } from "react";
import type { SystemTime } from "../models/SystemTime";
import type { RankingItem } from "../models/Ranking";
import { MonthlyScoreService } from "../services/MonthlyScoreService";
import { SystemTimeService } from "../services/SystemTimeService";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { AdminMenu } from "../components/AdminMenu";
import { Container } from "../components/Container";
import { AdminTimePanel } from "../components/app/admin/AdminTimePanel";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { RankingTable } from "../components/app/admin/RankingTable";


const now = () => new Date();
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const yearsAround = (center: number, padding = 2) => range(center - padding, center + padding);
const months = range(1, 12);

export default function AdminHomePage() {

    const [time, setTime] = useState<SystemTime | null>(null);
    const [ranking, setRanking] = useState<RankingItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");

    const y0 = now().getUTCFullYear();
    const m0 = now().getUTCMonth() + 1;

    const [year, setYear] = useState<number>(y0);
    const [month, setMonth] = useState<number>(m0);

    const years = useMemo(() => yearsAround(y0, 3), [y0]);

    useEffect(() => {
        let alive = true;

        const load = async () => {
            setLoading(true);
            try {
                const sys = await new SystemTimeService().list();
                if (!alive) return;
                setTime(sys.results[0] ?? null);
            } catch (e) {
                if (alive) setErr("Error loading system time.");
            } finally {
                if (alive) setLoading(false);
            }
        };
        load();

        return () => {
            alive = false;
        };
    }, []);

    useEffect(() => {
        let alive = true;

        const loadRanking = async () => {
            try {
                const data = await new MonthlyScoreService().ranking(year, month);
                if (alive) setRanking(data);
            } catch {
                if (alive) setErr("Error loading ranking.");
            }
        };
        loadRanking();

        return () => {
            alive = false;
        };
    }, [year, month]);

    const saveTime = async (payload: { is_active: boolean; simulated_now?: string | null; timezone?: string }) => {
        const updated = await new SystemTimeService().setNow(payload);
        setTime(updated);
    };

    if (loading) return <LoadingSpinner />;
    if (err) return <p className="text-red-500">{err}</p>;

    return (
        <>
            <AdminMenu/>

            <Container>
                <AdminTimePanel current={time} onSave={saveTime} />

                <Card title="Filters" className="mt-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Year</label>
                            <select
                                className="w-full rounded-md border px-3 py-2"
                                value={year}
                                onChange={(e) => setYear(parseInt(e.target.value))}
                            >
                                {years.map((y) => (
                                    <option key={y} value={y}>{y}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Month</label>
                            <select
                                className="w-full rounded-md border px-3 py-2"
                                value={month}
                                onChange={(e) => setMonth(parseInt(e.target.value))}
                            >
                                {months.map((m) => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Quick set “now”</label>
                            <div className="flex gap-2">
                                <Input
                                    type="datetime-local"
                                    disabled
                                    value=""
                                    onChange={() => { }}
                                />
                                <button
                                    className="px-3 py-2 rounded-md border shadow-sm"
                                    onClick={() => saveTime({ is_active: true, simulated_now: new Date().toISOString() })}
                                >
                                    Use current
                                </button>
                            </div>
                        </div>
                    </div>
                </Card>

                <div className="mt-6">
                    <RankingTable items={ranking} />
                </div>
            </Container>
        </>
    );
}
