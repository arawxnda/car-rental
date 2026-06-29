import React from "react";

/**
 * StatCard — reusable summary card for admin dashboards.
 *
 * Props:
 *  - label   {string}   Card title, e.g. "Active Orders"
 *  - value   {string}   Main metric value, e.g. "24" or "Rp 84.5M"
 *  - delta   {string}   Supporting text below the value, e.g. "↑ 3 from yesterday"
 *  - accent  {boolean}  If true, renders with dark-blue filled background
 */
export default function StatCard({ label, value, delta, accent = false }) {
    return (
        <div
            className={`rounded-xl p-4 border ${
                accent ? "bg-[#1A3A5C] border-[#1A3A5C]" : "bg-white border-gray-100"
            }`}
        >
            <div className={`text-xs font-medium mb-1.5 ${accent ? "text-white/70" : "text-gray-500"}`}>
                {label}
            </div>
            <div className={`text-2xl font-bold leading-none ${accent ? "text-white" : "text-gray-800"}`}>
                {value}
            </div>
            <div className={`text-xs mt-1 ${accent ? "text-white/60" : "text-gray-400"}`}>
                {delta}
            </div>
        </div>
    );
}
