import React from "react";

type KpiCardProps = {
    label: string;
    value: React.ReactNode;
    subtitle?: string;
};

export const KpiCard: React.FC<KpiCardProps> = ({ label, value, subtitle }) => (
    <div className="rounded-2xl border p-4 shadow-sm bg-white">
        <div className="text-sm text-gray-500">{label}</div>
        <div className="text-2xl font-semibold">{value}</div>
        {subtitle && <div className="text-xs text-gray-400 mt-1">{subtitle}</div>}
    </div>
);
