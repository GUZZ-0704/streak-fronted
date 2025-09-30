import { useState } from "react";
import type { SystemTime } from "../../../models/SystemTime";
import { Card } from "../../Card";
import { Input } from "../../Input";
import { Button } from "../../Button";
import { toIsoZ, toLocalInput } from "../../../fp/Mappers";


type Props = {
    current: SystemTime | null;
    onSave: (payload: { is_active: boolean; simulated_now?: string | null; timezone?: string }) => Promise<void>;
};

export function AdminTimePanel({ current, onSave }: Props) {
    const [isActive, setIsActive] = useState<boolean>(!!current?.is_active);
    const [simNow, setSimNow] = useState<string>(toLocalInput(current?.simulated_now || null) || "");
    const [tz, setTz] = useState<string>(current?.timezone || "UTC");
    const [saving, setSaving] = useState(false);

    const handleSave = async (activate?: boolean) => {
        setSaving(true);
        try {
            await onSave({
                is_active: activate !== undefined ? activate : isActive,
                simulated_now: toIsoZ(simNow),
                timezone: tz,
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <Card title="⏱️ System Time (admin)">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Active</label>
                    <div className="flex items-center gap-2">
                        <input
                            id="active"
                            type="checkbox"
                            className="h-4 w-4"
                            checked={isActive}
                            onChange={(e) => setIsActive(e.target.checked)}
                        />
                        <label htmlFor="active">{isActive ? "Simulated time ON" : "OFF"}</label>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Simulated date & time</label>
                    <Input
                        id="sim-now"
                        type="datetime-local"
                        value={simNow}
                        onChange={(e) => setSimNow(e.target.value)}
                    />
                    <p className="text-xs text-gray-500 mt-1">Leave empty to use real time.</p>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Timezone (IANA)</label>
                    <Input id="tz" type="text" value={tz} onChange={(e) => setTz(e.target.value)} />
                    <p className="text-xs text-gray-500 mt-1">e.g., America/La_Paz, UTC</p>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                <Button title={saving ? "Saving..." : "Save"}  onClick={() => handleSave()} />
                <Button title="Activate" onClick={() => handleSave(true)} />
                <Button title="Deactivate" onClick={() => handleSave(false)} />
            </div>

            {current && (
                <div className="mt-4 text-sm text-gray-600">
                    <div><b>Current:</b> {current.is_active ? "Active" : "Inactive"}</div>
                    <div><b>Simulated:</b> {current.simulated_now ?? "—"}</div>
                    <div><b>Timezone:</b> {current.timezone}</div>
                    <div><b>Updated at:</b> {current.updated_at}</div>
                </div>
            )}
        </Card>
    );
}
