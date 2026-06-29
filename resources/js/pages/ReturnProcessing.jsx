import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const ACTIVE_RENTALS = [
    { id: "BK-20260002", customer: "Siti Rahayu", phone: "0821-9876-5432", vehicle: "Mitsubishi Xpander", plate: "F 7890 IJ", type: "MPV", startDate: "2026-04-20", endDate: "2026-04-23", pricePerDay: 450000 },
    { id: "BK-20260006", customer: "Maya Lestari", phone: "0819-2233-4455", vehicle: "Toyota Rush", plate: "H 3344 MN", type: "SUV", startDate: "2026-04-28", endDate: "2026-04-30", pricePerDay: 520000 },
];

const DONE_RETURNS = [
    { id: "BK-20260001", customer: "Budi Santoso", vehicle: "Toyota Avanza", plate: "B 1234 AB", returnedDate: "2026-04-13", condition: "Good", fine: 0, notes: "Vehicle returned on time." },
];

const CONDITIONS = ["Good", "Minor Damage", "Major Damage"];
const CONDITION_CONFIG = {
    Good:           { badge: "bg-green-100 text-green-700",  fine: 0 },
    "Minor Damage": { badge: "bg-yellow-100 text-yellow-700", fine: 150000 },
    "Major Damage": { badge: "bg-red-100 text-red-600",      fine: 500000 },
};

const formatRp   = (v) => `Rp ${v.toLocaleString("id-ID")}`;
const formatDate = (d) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
const daysDiff   = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

export default function ReturnProcessing() {
    const [rentals, setRentals]     = useState(ACTIVE_RENTALS);
    const [history, setHistory]     = useState(DONE_RETURNS);
    const [processing, setProcessing] = useState(null);
    const [form, setForm] = useState({ returnedDate: new Date().toISOString().slice(0, 10), condition: "Good", fuelLevel: "Full", notes: "", customFine: "" });
    const [activeTab, setActiveTab] = useState("active");

    const today = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    const openProcessing = (r) => {
        setProcessing(r);
        setForm({ returnedDate: new Date().toISOString().slice(0, 10), condition: "Good", fuelLevel: "Full", notes: "", customFine: "" });
    };

    const calcFine = () => {
        if (!processing) return 0;
        const baseFine = CONDITION_CONFIG[form.condition]?.fine ?? 0;
        const late     = daysDiff(processing.endDate, form.returnedDate);
        const lateFine = late > 0 ? late * processing.pricePerDay : 0;
        return baseFine + lateFine + (parseInt(form.customFine) || 0);
    };

    const handleConfirm = () => {
        const fine    = calcFine();
        const lateDays = daysDiff(processing.endDate, form.returnedDate);
        setHistory((prev) => [{ id: processing.id, customer: processing.customer, vehicle: processing.vehicle, plate: processing.plate, returnedDate: form.returnedDate, condition: form.condition, fine, lateDays, notes: form.notes }, ...prev]);
        setRentals((prev) => prev.filter((r) => r.id !== processing.id));
        setProcessing(null);
    };

    const lateDays  = processing ? daysDiff(processing.endDate, form.returnedDate) : 0;
    const totalFine = calcFine();

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between">
                    <h1 className="text-base font-bold text-gray-800">Return Processing</h1>
                    <span className="text-xs text-gray-400">{today}</span>
                </div>

                <div className="p-6">
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                        {[
                            { label: "Active Rentals",    value: rentals.length, icon: "🚗", color: "bg-blue-500" },
                            { label: "Returns Processed", value: history.length, icon: "✅", color: "bg-green-500" },
                            { label: "Pending Returns",   value: rentals.length, icon: "🕐", color: "bg-yellow-500" },
                        ].map((s) => (
                            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center text-lg`}>{s.icon}</div>
                                <div>
                                    <div className="text-2xl font-bold text-gray-800">{s.value}</div>
                                    <div className="text-xs text-gray-400">{s.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-1 bg-white rounded-xl border border-gray-100 p-1 mb-4 w-fit">
                        {[["active","Active Rentals"],["history","Return History"]].map(([key, label]) => (
                            <button key={key} id={`tab-${key}`} onClick={() => setActiveTab(key)}
                                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${activeTab === key ? "bg-[#1A3A5C] text-white" : "text-gray-500 hover:bg-gray-50"}`}>
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* Active Rentals Tab */}
                    {activeTab === "active" && (
                        <div className="space-y-3">
                            {rentals.length === 0 ? (
                                <div className="bg-white rounded-xl border border-gray-100 py-16 text-center text-gray-400">
                                    <div className="text-3xl mb-2">✅</div><div>Tidak ada rental aktif</div>
                                </div>
                            ) : rentals.map((r) => {
                                const late = daysDiff(r.endDate, new Date().toISOString().slice(0, 10));
                                return (
                                    <div key={r.id} className="bg-white rounded-xl border border-gray-100 p-5">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-mono text-xs text-gray-400">{r.id}</span>
                                                    {late > 0 && <span className="text-xs font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">⚠ Terlambat {late} hari</span>}
                                                </div>
                                                <h3 className="font-bold text-gray-800">{r.vehicle}</h3>
                                                <p className="text-xs text-gray-400">{r.plate} · {r.type}</p>
                                            </div>
                                            <button id={`process-${r.id}`} onClick={() => openProcessing(r)}
                                                className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition">
                                                Proses Pengembalian
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-4 gap-3 mt-4 text-xs">
                                            {[["Customer", r.customer],["Telepon", r.phone],["Tgl Mulai", formatDate(r.startDate)],["Jatuh Tempo", formatDate(r.endDate)]].map(([label, val]) => (
                                                <div key={label} className="bg-gray-50 rounded-lg px-3 py-2">
                                                    <div className="text-gray-400 mb-0.5">{label}</div>
                                                    <div className="font-semibold text-gray-700">{val}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* History Tab */}
                    {activeTab === "history" && (
                        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-100">
                                        {["Booking ID","Customer","Vehicle","Return Date","Condition","Fine","Notes"].map((h) => (
                                            <th key={h} className="text-left px-4 py-3 text-gray-400 font-semibold">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {history.length === 0 ? (
                                        <tr><td colSpan={7} className="text-center py-12 text-gray-400"><div className="text-3xl mb-2">📋</div>Belum ada riwayat</td></tr>
                                    ) : history.map((h) => (
                                        <tr key={h.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
                                            <td className="px-4 py-3 font-mono text-gray-500">{h.id}</td>
                                            <td className="px-4 py-3 font-semibold text-gray-700">{h.customer}</td>
                                            <td className="px-4 py-3 text-gray-600"><div>{h.vehicle}</div><div className="text-gray-400">{h.plate}</div></td>
                                            <td className="px-4 py-3 text-gray-600">{formatDate(h.returnedDate)}</td>
                                            <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full font-semibold ${CONDITION_CONFIG[h.condition]?.badge}`}>{h.condition}</span></td>
                                            <td className="px-4 py-3 font-bold">{h.fine > 0 ? <span className="text-red-600">{formatRp(h.fine)}</span> : <span className="text-green-600">—</span>}</td>
                                            <td className="px-4 py-3 text-gray-500 max-w-[140px] truncate">{h.notes || "—"}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Process Return Modal */}
            {processing && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4" onClick={() => setProcessing(null)}>
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="bg-[#1A3A5C] px-6 py-5 flex items-start justify-between">
                            <div>
                                <div className="text-white/60 text-xs font-mono">{processing.id}</div>
                                <div className="text-white font-bold text-lg">{processing.vehicle}</div>
                                <div className="text-white/50 text-xs">{processing.customer} · {processing.plate}</div>
                            </div>
                            <button onClick={() => setProcessing(null)} className="text-white/50 hover:text-white text-xl leading-none mt-1">✕</button>
                        </div>

                        <div className="px-6 py-5 space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Return Date</label>
                                    <input id="return-date" type="date" value={form.returnedDate}
                                        onChange={(e) => setForm((p) => ({ ...p, returnedDate: e.target.value }))}
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />
                                    {lateDays > 0 && <p className="text-xs text-red-500 mt-1 font-semibold">⚠ Terlambat {lateDays} hari</p>}
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Level BBM</label>
                                    <select id="fuel-level" value={form.fuelLevel} onChange={(e) => setForm((p) => ({ ...p, fuelLevel: e.target.value }))}
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400">
                                        {["Full","3/4","1/2","1/4","Empty"].map((o) => <option key={o}>{o}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-2 block">Kondisi Kendaraan</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {CONDITIONS.map((c) => (
                                        <button key={c} id={`condition-${c.replace(/ /g,"-").toLowerCase()}`}
                                            onClick={() => setForm((p) => ({ ...p, condition: c, customFine: "" }))}
                                            className={`py-2.5 rounded-lg text-xs font-bold border-2 transition ${form.condition === c
                                                ? c === "Good" ? "border-green-400 bg-green-50 text-green-700"
                                                : c === "Minor Damage" ? "border-yellow-400 bg-yellow-50 text-yellow-700"
                                                : "border-red-400 bg-red-50 text-red-600"
                                                : "border-gray-100 text-gray-500 hover:border-gray-200"}`}>
                                            {c === "Good" ? "✅" : c === "Minor Damage" ? "⚠️" : "🔴"} {c}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-xs">
                                <div className="font-semibold text-gray-600 mb-1">Rincian Denda</div>
                                {[
                                    [`Denda Kondisi (${form.condition})`, CONDITION_CONFIG[form.condition]?.fine ?? 0],
                                    [`Keterlambatan (${lateDays > 0 ? lateDays : 0} hari)`, lateDays > 0 ? lateDays * processing.pricePerDay : 0],
                                ].map(([label, val]) => (
                                    <div key={label} className="flex justify-between">
                                        <span className="text-gray-400">{label}</span>
                                        <span className={val > 0 ? "text-red-500 font-semibold" : "text-gray-400"}>{formatRp(val)}</span>
                                    </div>
                                ))}
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Additional Fine</span>
                                    <input id="custom-fine" type="number" min="0" placeholder="0" value={form.customFine}
                                        onChange={(e) => setForm((p) => ({ ...p, customFine: e.target.value }))}
                                        className="w-28 px-2 py-1 text-xs border border-gray-200 rounded-lg text-right focus:outline-none focus:ring-1 focus:ring-orange-400" />
                                </div>
                                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold">
                                    <span className="text-gray-600">Total Denda</span>
                                    <span className={totalFine > 0 ? "text-red-600 text-sm" : "text-green-600 text-sm"}>
                                        {totalFine > 0 ? formatRp(totalFine) : "Tidak Ada Denda"}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Catatan</label>
                                <textarea id="return-notes" value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                                    rows={2} placeholder="Deskripsikan kondisi kendaraan..."
                                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none" />
                            </div>

                            <div className="flex gap-2">
                                <button onClick={() => setProcessing(null)}
                                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition">Cancel</button>
                                <button id="confirm-return" onClick={handleConfirm}
                                    className="flex-1 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition">Konfirmasi Pengembalian</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
