import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const INITIAL_TIERS = [
    { id: 1, category: "City Car", example: "Honda Brio, Agya, Ayla",     pricePerDay: 220000, deposit: 500000,  driverFee: 150000, lateFeePerDay: 220000, insurance: 30000 },
    { id: 2, category: "MPV",      example: "Avanza, Xenia, Xpander",     pricePerDay: 400000, deposit: 800000,  driverFee: 200000, lateFeePerDay: 400000, insurance: 50000 },
    { id: 3, category: "SUV",      example: "CR-V, Rush, Fortuner",       pricePerDay: 580000, deposit: 1200000, driverFee: 250000, lateFeePerDay: 580000, insurance: 75000 },
    { id: 4, category: "Luxury",   example: "Alphard, Innova Zenix",      pricePerDay: 900000, deposit: 2000000, driverFee: 350000, lateFeePerDay: 900000, insurance: 120000 },
];

const INITIAL_FINES = [
    { id: 1, type: "Minor Damage", description: "Lecet kecil, kaca baret", amount: 150000 },
    { id: 2, type: "Major Damage", description: "Kerusakan besar, bodi penyok", amount: 500000 },
    { id: 3, type: "Lost Key",     description: "Kunci kendaraan hilang",  amount: 300000 },
    { id: 4, type: "Fuel Not Full",description: "BBM tidak diisi penuh",   amount: 100000 },
];

const formatRp = (v) => `Rp ${v.toLocaleString("id-ID")}`;

const EMPTY_TIER = { category: "", example: "", pricePerDay: "", deposit: "", driverFee: "", lateFeePerDay: "", insurance: "" };
const EMPTY_FINE = { type: "", description: "", amount: "" };

export default function PricingAndTariff() {
    const [tiers, setTiers]           = useState(INITIAL_TIERS);
    const [fines, setFines]           = useState(INITIAL_FINES);
    const [activeTab, setActiveTab]   = useState("pricing");
    const [tierModal, setTierModal]   = useState(null); // null | { mode, data }
    const [fineModal, setFineModal]   = useState(null);
    const [tierForm, setTierForm]     = useState(EMPTY_TIER);
    const [fineForm, setFineForm]     = useState(EMPTY_FINE);
    const [deleteTarget, setDelete]   = useState(null); // { type: "tier"|"fine", item }
    const [saveFlash, setSaveFlash]   = useState(false);

    const today = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    // ── Tier CRUD
    const openAddTier  = () => { setTierForm(EMPTY_TIER); setTierModal({ mode: "add" }); };
    const openEditTier = (t) => { setTierForm({ ...t, pricePerDay: t.pricePerDay, deposit: t.deposit, driverFee: t.driverFee, lateFeePerDay: t.lateFeePerDay, insurance: t.insurance }); setTierModal({ mode: "edit", data: t }); };

    const saveTier = () => {
        const parsed = { ...tierForm, pricePerDay: +tierForm.pricePerDay, deposit: +tierForm.deposit, driverFee: +tierForm.driverFee, lateFeePerDay: +tierForm.lateFeePerDay, insurance: +tierForm.insurance };
        if (tierModal.mode === "add") {
            setTiers((p) => [...p, { id: Date.now(), ...parsed }]);
        } else {
            setTiers((p) => p.map((t) => t.id === tierModal.data.id ? { ...t, ...parsed } : t));
        }
        setTierModal(null);
        flash();
    };

    // ── Fine CRUD
    const openAddFine  = () => { setFineForm(EMPTY_FINE); setFineModal({ mode: "add" }); };
    const openEditFine = (f) => { setFineForm({ ...f, amount: f.amount }); setFineModal({ mode: "edit", data: f }); };

    const saveFine = () => {
        const parsed = { ...fineForm, amount: +fineForm.amount };
        if (fineModal.mode === "add") {
            setFines((p) => [...p, { id: Date.now(), ...parsed }]);
        } else {
            setFines((p) => p.map((f) => f.id === fineModal.data.id ? { ...f, ...parsed } : f));
        }
        setFineModal(null);
        flash();
    };

    const handleDelete = () => {
        if (deleteTarget.type === "tier") setTiers((p) => p.filter((t) => t.id !== deleteTarget.item.id));
        else setFines((p) => p.filter((f) => f.id !== deleteTarget.item.id));
        setDelete(null);
        flash();
    };

    const flash = () => { setSaveFlash(true); setTimeout(() => setSaveFlash(false), 2500); };

    const TIER_FIELDS = [
        { key: "category",     label: "Category",           type: "text",   placeholder: "e.g. MPV" },
        { key: "example",      label: "Vehicle Example",    type: "text",   placeholder: "e.g. Avanza, Xenia" },
        { key: "pricePerDay",  label: "Price / Day (Rp)",   type: "number", placeholder: "400000" },
        { key: "deposit",      label: "Deposit (Rp)",       type: "number", placeholder: "800000" },
        { key: "driverFee",    label: "Driver Fee (Rp)",    type: "number", placeholder: "200000" },
        { key: "lateFeePerDay",label: "Late Fee / Day (Rp)",type: "number", placeholder: "400000" },
        { key: "insurance",    label: "Insurance / Day (Rp)",type:"number", placeholder: "50000" },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between">
                    <h1 className="text-base font-bold text-gray-800">Pricing & Tariff</h1>
                    <div className="flex items-center gap-3">
                        {saveFlash && (
                            <span className="text-xs text-green-600 font-semibold bg-green-50 px-3 py-1.5 rounded-lg">✅ Saved</span>
                        )}
                        <span className="text-xs text-gray-400">{today}</span>
                    </div>
                </div>

                <div className="p-6">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                        {[
                            { label: "Vehicle Categories", value: tiers.length,  icon: "🚗", color: "bg-[#1A3A5C]" },
                            { label: "Fine Types",         value: fines.length,  icon: "⚠️",  color: "bg-orange-500" },
                            { label: "Lowest Price",       value: formatRp(Math.min(...tiers.map((t) => t.pricePerDay))), icon: "💰", color: "bg-green-500" },
                        ].map((s) => (
                            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center text-lg`}>{s.icon}</div>
                                <div>
                                    <div className="text-lg font-bold text-gray-800">{s.value}</div>
                                    <div className="text-xs text-gray-400">{s.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-1 bg-white rounded-xl border border-gray-100 p-1 mb-4 w-fit">
                        {[["pricing","Rental Rates"],["fines","Fine Rates"]].map(([key, label]) => (
                            <button key={key} id={`tab-${key}`} onClick={() => setActiveTab(key)}
                                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${activeTab === key ? "bg-[#1A3A5C] text-white" : "text-gray-500 hover:bg-gray-50"}`}>
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* ── Pricing Tab ── */}
                    {activeTab === "pricing" && (
                        <div>
                            <div className="flex justify-end mb-3">
                                <button id="btn-add-tier" onClick={openAddTier}
                                    className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition flex items-center gap-1.5">
                                    + Add Category
                                </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {tiers.map((t) => (
                                    <div key={t.id} className="bg-white rounded-xl border border-gray-100 p-5">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h3 className="font-bold text-gray-800 text-sm">{t.category}</h3>
                                                <p className="text-xs text-gray-400 mt-0.5">{t.example}</p>
                                            </div>
                                            <div className="flex gap-1.5">
                                                <button id={`edit-tier-${t.id}`} onClick={() => openEditTier(t)}
                                                    className="px-2.5 py-1 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 transition text-xs">Edit</button>
                                                <button id={`delete-tier-${t.id}`} onClick={() => setDelete({ type: "tier", item: t })}
                                                    className="px-2.5 py-1 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition text-xs">Delete</button>
                                            </div>
                                        </div>

                                        <div className="text-center bg-[#1A3A5C]/5 rounded-xl py-3 mb-3">
                                            <div className="text-2xl font-bold text-[#1A3A5C]">{formatRp(t.pricePerDay)}</div>
                                            <div className="text-xs text-gray-400 mt-0.5">per day</div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            {[
                                                ["Deposit",      formatRp(t.deposit)],
                                                ["Driver Fee",   formatRp(t.driverFee)],
                                                ["Late Fee",     `${formatRp(t.lateFeePerDay)}/day`],
                                                ["Insurance",    `${formatRp(t.insurance)}/day`],
                                            ].map(([label, val]) => (
                                                <div key={label} className="bg-gray-50 rounded-lg px-3 py-2">
                                                    <div className="text-gray-400 mb-0.5">{label}</div>
                                                    <div className="font-semibold text-gray-700">{val}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ── Fines Tab ── */}
                    {activeTab === "fines" && (
                        <div>
                            <div className="flex justify-end mb-3">
                                <button id="btn-add-fine" onClick={openAddFine}
                                    className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition">
                                    + Add Fine
                                </button>
                            </div>
                            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                                <table className="w-full text-xs">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-100">
                                            {["Fine Type","Description","Amount","Action"].map((h) => (
                                                <th key={h} className="text-left px-4 py-3 text-gray-400 font-semibold">{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {fines.map((f) => (
                                            <tr key={f.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
                                                <td className="px-4 py-3 font-bold text-gray-700">{f.type}</td>
                                                <td className="px-4 py-3 text-gray-500">{f.description}</td>
                                                <td className="px-4 py-3 font-bold text-orange-600">{formatRp(f.amount)}</td>
                                                <td className="px-4 py-3">
                                                    <div className="flex gap-1.5">
                                                        <button id={`edit-fine-${f.id}`} onClick={() => openEditFine(f)}
                                                            className="px-2.5 py-1 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 transition">Edit</button>
                                                        <button id={`delete-fine-${f.id}`} onClick={() => setDelete({ type: "fine", item: f })}
                                                            className="px-2.5 py-1 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition">Delete</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* ── Tier Modal ── */}
            {tierModal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4" onClick={() => setTierModal(null)}>
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="bg-[#1A3A5C] px-6 py-5 flex items-center justify-between">
                            <h2 className="text-white font-bold">{tierModal.mode === "add" ? "Add Category" : "Edit Category"}</h2>
                            <button onClick={() => setTierModal(null)} className="text-white/50 hover:text-white text-xl">✕</button>
                        </div>
                        <div className="px-6 py-5 space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                {TIER_FIELDS.map((f) => (
                                    <div key={f.key} className={f.key === "example" ? "col-span-2" : ""}>
                                        <label className="text-xs font-semibold text-gray-500 mb-1 block">{f.label}</label>
                                        <input id={`tier-${f.key}`} type={f.type} placeholder={f.placeholder}
                                            value={tierForm[f.key]}
                                            onChange={(e) => setTierForm((p) => ({ ...p, [f.key]: e.target.value }))}
                                            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-2 pt-1">
                                <button onClick={() => setTierModal(null)}
                                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition">Cancel</button>
                                <button id="save-tier" onClick={saveTier}
                                    className="flex-1 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition">Save</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Fine Modal ── */}
            {fineModal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4" onClick={() => setFineModal(null)}>
                    <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="bg-[#1A3A5C] px-6 py-5 flex items-center justify-between">
                            <h2 className="text-white font-bold">{fineModal.mode === "add" ? "Add Fine" : "Edit Fine"}</h2>
                            <button onClick={() => setFineModal(null)} className="text-white/50 hover:text-white text-xl">✕</button>
                        </div>
                        <div className="px-6 py-5 space-y-3">
                            {[
                                { key: "type",        label: "Fine Type",  type: "text",   placeholder: "e.g. Minor Damage" },
                                { key: "description", label: "Description",    type: "text",   placeholder: "e.g. Small scratch" },
                                { key: "amount",      label: "Amount (Rp)", type: "number", placeholder: "150000" },
                            ].map((f) => (
                                <div key={f.key}>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">{f.label}</label>
                                    <input id={`fine-${f.key}`} type={f.type} placeholder={f.placeholder}
                                        value={fineForm[f.key]}
                                        onChange={(e) => setFineForm((p) => ({ ...p, [f.key]: e.target.value }))}
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />
                                </div>
                            ))}
                            <div className="flex gap-2 pt-1">
                                <button onClick={() => setFineModal(null)}
                                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition">Cancel</button>
                                <button id="save-fine" onClick={saveFine}
                                    className="flex-1 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition">Save</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Delete Confirm ── */}
            {deleteTarget && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60] px-4" onClick={() => setDelete(null)}>
                    <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="text-4xl mb-3">🗑️</div>
                        <h2 className="text-base font-bold text-gray-800 mb-1">Delete {deleteTarget.type === "tier" ? "Category" : "Fine"}?</h2>
                        <p className="text-sm text-gray-500 mb-5">
                            <span className="font-semibold text-gray-700">{deleteTarget.item.category || deleteTarget.item.type}</span> will be permanently deleted.
                        </p>
                        <div className="flex gap-3">
                            <button id="delete-cancel" onClick={() => setDelete(null)}
                                className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition">Cancel</button>
                            <button id="delete-confirm" onClick={handleDelete}
                                className="flex-1 py-2.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition">Yes, Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
