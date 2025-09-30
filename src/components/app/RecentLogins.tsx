import type { LoginEvent } from "../../models/LoginEvent";

const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });

export function RecentLogins({ events }: { events: LoginEvent[] }) {
    if (!events.length) {
        return <p className="text-gray-600">You have no login events yet.</p>;
    }
    return (
        <ul className="divide-y rounded-2xl border bg-white">
            {events.map(ev => (
                <li key={ev.id} className="p-3 flex items-center justify-between">
                    <span>Login</span>
                    <span className="text-gray-600">{fmt(ev.login_on)}</span>
                </li>
            ))}
        </ul>
    );
}
