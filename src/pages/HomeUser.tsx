import { useEffect, useState } from "react";
import type { LoginEvent } from "../models/LoginEvent";
import type { MeSummaryResponse } from "../models/User";
import type { RankingItem } from "../models/Ranking";
import type { SystemTime } from "../models/SystemTime";
import { MeService } from "../services/MeService";
import { LoginEventService } from "../services/LoginEventService";
import { MonthlyScoreService } from "../services/MonthlyScoreService";
import { SystemTimeService } from "../services/SystemTimeService";

import { LoadingSpinner } from "../components/LoadingSpinner";
import { Container } from "../components/Container";
import { Card } from "../components/Card";
import { StreakSummary } from "../components/app/StreakSummary";
import { RecentLogins } from "../components/app/RecentLogins";
import { UserMenu } from "../components/UserMenu";
import { MonthlyRankingList } from "../components/app/MonthlyRankingList";

const take = <T,>(n: number) => (xs: T[]) => xs.slice(0, n);
const byDateDesc = (a: LoginEvent, b: LoginEvent) =>
  new Date(b.login_on).getTime() - new Date(a.login_on).getTime();
const monthKey = (d: Date) => [d.getUTCFullYear(), d.getUTCMonth() + 1] as const;

const nowFromSystemTime = (st: SystemTime | null): Date => {
  if (st && st.is_active && st.simulated_now) return new Date(st.simulated_now);
  return new Date();
};

type Tab = "logins" | "ranking";

export default function HomeUser() {
  const [me, setMe] = useState<MeSummaryResponse | null>(null);
  const [events, setEvents] = useState<LoginEvent[]>([]);
  const [ranking, setRanking] = useState<RankingItem[]>([]);
  const [systemTime, setSystemTime] = useState<SystemTime | null>(null);

  const [loading, setLoading] = useState(true);
  const [checkingIn, setCheckingIn] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("logins");

  useEffect(() => {
    let alive = true;

    const run = async () => {
      try {
        const sys = await new SystemTimeService().list();
        const st = sys.results[0] ?? null;
        if (!alive) return;
        setSystemTime(st);

        setCheckingIn(true);
        try {
          const res = await new MeService().checkIn();
          if (!alive) return;
          if (res?.me) setMe(res.me);
        } catch {
          // si ya hizo check-in hoy, ignorar
        } finally {
          if (alive) setCheckingIn(false);
        }

        const summary = await new MeService().getSummary();
        if (!alive) return;
        setMe(summary);

        const page1 = await new LoginEventService().listMine(1);
        if (!alive) return;
        const recent10 = take<LoginEvent>(10)(page1.results.slice().sort(byDateDesc));
        setEvents(recent10);

        const d = nowFromSystemTime(st);
        const [y, m] = monthKey(d);
        const rk = await new MonthlyScoreService().ranking(y, m);
        if (!alive) return;
        setRanking(rk);

      } catch (err) {
        console.error(err);
        if (alive) setError("Ocurrió un error al cargar tu información.");
      } finally {
        if (alive) setLoading(false);
      }
    };

    run();
    return () => { alive = false; };
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!me) return null;

  const [y, m] = monthKey(nowFromSystemTime(systemTime));

  return (
    <>
      <UserMenu />

      <Container>
        <Card title="Welcome back 👋" className="mb-6">
          <StreakSummary me={me} year={y} month={m} />
          {checkingIn && (
            <div className="mt-2 text-sm text-gray-500">
              Registering your daily check-in…
            </div>
          )}
        </Card>

        <div className="sticky bottom-0 z-10">
          <div className="mx-auto max-w-5xl">
            <div className="mb-3 inline-flex overflow-hidden rounded-2xl border bg-white shadow-sm">
              <button
                className={`px-4 py-2 ${tab === "logins" ? "bg-gray-100 font-semibold" : ""}`}
                onClick={() => setTab("logins")}
              >
                Recent logins
              </button>
              <button
                className={`px-4 py-2 border-l ${tab === "ranking" ? "bg-gray-100 font-semibold" : ""}`}
                onClick={() => setTab("ranking")}
              >
                Monthly ranking
              </button>
            </div>
          </div>
        </div>

        {tab === "logins" ? (
          <Card title="Recent logins">
            <RecentLogins events={events} />
          </Card>
        ) : (
          <Card title={`Monthly ranking — ${m}/${y}`}>
            <MonthlyRankingList items={ranking} />
          </Card>
        )}
      </Container>
    </>
  );
}
