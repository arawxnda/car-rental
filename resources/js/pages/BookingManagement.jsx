import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const initialBookings = [
    {
        id: "BK-20260001",
        customer: "Budi Santoso",
        phone: "0812-3456-7890",
        vehicle: "Toyota Avanza",
        plate: "B 1234 AB",
        type: "MPV",
        startDate: "2026-04-10",
        endDate: "2026-04-13",
        days: 3,
        total: 1050000,
        status: "Completed",
        driver: "Self Drive",
        pickupLocation: "Kantor Pusat",
        paymentStatus: "Paid",
        submittedAt: "2026-04-08 09:14",
    },
    {
        id: "BK-20260002",
        customer: "Siti Rahayu",
        phone: "0821-9876-5432",
        vehicle: "Mitsubishi Xpander",
        plate: "F 7890 IJ",
        type: "MPV",
        startDate: "2026-04-20",
        endDate: "2026-04-23",
        days: 3,
        total: 1350000,
        status: "Active",
        driver: "Self Drive",
        pickupLocation: "Bandara Soekarno-Hatta T2",
        paymentStatus: "Paid",
        submittedAt: "2026-04-18 14:30",
    },
    {
        id: "BK-20260003",
        customer: "Ahmad Fauzi",
        phone: "0856-1234-5678",
        vehicle: "Honda CR-V",
        plate: "D 5678 CD",
        type: "SUV",
        startDate: "2026-05-01",
        endDate: "2026-05-03",
        days: 2,
        total: 1200000,
        status: "Pending",
        driver: "With Driver",
        pickupLocation: "Kantor Pusat",
        paymentStatus: "Awaiting Payment",
        submittedAt: "2026-04-22 10:05",
    },
    {
        id: "BK-20260004",
        customer: "Rina Dewi",
        phone: "0878-8765-4321",
        vehicle: "Toyota Innova",
        plate: "B 9012 EF",
        type: "MPV",
        startDate: "2026-04-25",
        endDate: "2026-04-27",
        days: 2,
        total: 1000000,
        status: "Pending",
        driver: "Self Drive",
        pickupLocation: "Kantor Pusat",
        paymentStatus: "Paid",
        submittedAt: "2026-04-21 16:44",
    },
    {
        id: "BK-20260005",
        customer: "Hendra Wijaya",
        phone: "0813-5555-9999",
        vehicle: "Honda Brio",
        plate: "G 1122 KL",
        type: "City Car",
        startDate: "2026-04-15",
        endDate: "2026-04-15",
        days: 1,
        total: 220000,
        status: "Cancelled",
        driver: "Self Drive",
        pickupLocation: "Kantor Pusat",
        paymentStatus: "Refunded",
        submittedAt: "2026-04-14 08:00",
    },
    {
        id: "BK-20260006",
        customer: "Maya Lestari",
        phone: "0819-2233-4455",
        vehicle: "Toyota Rush",
        plate: "H 3344 MN",
        type: "SUV",
        startDate: "2026-04-28",
        endDate: "2026-04-30",
        days: 2,
        total: 1040000,
        status: "Confirmed",
        driver: "Self Drive",
        pickupLocation: "Bandara Halim",
        paymentStatus: "Paid",
        submittedAt: "2026-04-22 07:30",
    },
];

const STATUS_CONFIG = {
    Pending:   { badge: "bg-yellow-100 text-yellow-700", dot: "bg-yellow-400", icon: "🕐" },
    Confirmed: { badge: "bg-blue-100 text-blue-700",    dot: "bg-blue-400",   icon: "✔️" },
    Active:    { badge: "bg-green-100 text-green-700",  dot: "bg-green-400",  icon: "🟢" },
    Completed: { badge: "bg-gray-100 text-gray-600",    dot: "bg-gray-400",   icon: "✅" },
    Cancelled: { badge: "bg-red-100 text-red-600",      dot: "bg-red-400",    icon: "❌" },
};

const PAYMENT_CONFIG = {
    Paid:              "bg-green-50 text-green-600",
    "Awaiting Payment":"bg-yellow-50 text-yellow-600",
    Refunded:          "bg-gray-100 text-gray-500",
};

const formatRp  = (v) => `Rp ${v.toLocaleString("id-ID")}`;
const formatDate = (d) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

export default function BookingManagement() {
    const [bookings, setBookings]           = useState(initialBookings);
    const [filterStatus, setFilterStatus]   = useState("All");
    const [search, setSearch]               = useState("");
    const [selectedBooking, setSelected]    = useState(null);
    const [confirmAction, setConfirmAction] = useState(null); // { booking, action }

    const counts = ["All", "Pending", "Confirmed", "Active", "Completed", "Cancelled"].reduce(
        (acc, s) => ({
            ...acc,
            [s]: s === "All" ? bookings.length : bookings.filter((b) => b.status === s).length,
        }),
        {}
    );

    const filtered = bookings.filter((b) => {
        const matchStatus = filterStatus === "All" || b.status === filterStatus;
        const q = search.toLowerCase();
        const matchSearch =
            b.customer.toLowerCase().includes(q) ||
            b.vehicle.toLowerCase().includes(q) ||
            b.id.toLowerCase().includes(q);
        return matchStatus && matchSearch;
    });

    const applyAction = (id, action) => {
        const newStatus = action === "approve" ? "Confirmed" : "Cancelled";
        setBookings((prev) =>
            prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
        );
        setConfirmAction(null);
        setSelected(null);
    };

    const today = new Date().toLocaleDateString("id-ID", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
    });

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                {/* Top Bar */}
                <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between">
                    <h1 className="text-base font-bold text-gray-800">Booking Management</h1>
                    <span className="text-xs text-gray-400">{today}</span>
                </div>

                <div className="p-6">
                    {/* Stat Chips */}
                    <div className="grid grid-cols-5 gap-3 mb-5">
                        {[
                            { label: "Total Bookings", value: counts.All,      color: "bg-[#1A3A5C]" },
                            { label: "Pending",         value: counts.Pending,  color: "bg-yellow-500" },
                            { label: "Active",          value: counts.Active,   color: "bg-green-500" },
                            { label: "Confirmed",       value: counts.Confirmed,color: "bg-blue-500" },
                            { label: "Completed",       value: counts.Completed,color: "bg-gray-400" },
                        ].map((s) => (
                            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4">
                                <div className={`w-2 h-2 rounded-full ${s.color} mb-2`} />
                                <div className="text-2xl font-bold text-gray-800">{s.value}</div>
                                <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Toolbar */}
                    <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4">
                        <div className="flex items-center justify-between gap-4">
                            {/* Search */}
                            <div className="relative flex-1 max-w-xs">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">🔍</span>
                                <input
                                    id="booking-search"
                                    type="text"
                                    placeholder="Search customer, vehicle, or ID..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>

                            {/* Filter tabs */}
                            <div className="flex gap-1.5">
                                {["All", "Pending", "Confirmed", "Active", "Completed", "Cancelled"].map((s) => (
                                    <button
                                        key={s}
                                        id={`tab-${s.toLowerCase()}`}
                                        onClick={() => setFilterStatus(s)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                                            filterStatus === s
                                                ? "bg-[#1A3A5C] text-white"
                                                : "text-gray-500 hover:bg-gray-100"
                                        }`}
                                    >
                                        {s}
                                        <span className={`ml-1 text-xs ${filterStatus === s ? "text-white/70" : "text-gray-400"}`}>
                                            {counts[s]}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b border-gray-100 bg-gray-50">
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Booking ID</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Customer</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Vehicle</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Period</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Total</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Payment</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Status</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="text-center py-16 text-gray-400">
                                            <div className="text-3xl mb-2">📭</div>
                                            <div>No bookings found</div>
                                        </td>
                                    </tr>
                                ) : (
                                    filtered.map((b) => {
                                        const st = STATUS_CONFIG[b.status];
                                        return (
                                            <tr
                                                key={b.id}
                                                className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors"
                                            >
                                                <td className="px-4 py-3 font-mono text-gray-500">{b.id}</td>
                                                <td className="px-4 py-3">
                                                    <div className="font-semibold text-gray-800">{b.customer}</div>
                                                    <div className="text-gray-400">{b.phone}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="font-semibold text-gray-800">{b.vehicle}</div>
                                                    <div className="text-gray-400">{b.plate}</div>
                                                </td>
                                                <td className="px-4 py-3 text-gray-600">
                                                    <div>{formatDate(b.startDate)}</div>
                                                    <div className="text-gray-400">→ {formatDate(b.endDate)}</div>
                                                </td>
                                                <td className="px-4 py-3 font-bold text-[#1A3A5C]">
                                                    {formatRp(b.total)}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${PAYMENT_CONFIG[b.paymentStatus]}`}>
                                                        {b.paymentStatus}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold w-fit ${st.badge}`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                                                        {b.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-1.5">
                                                        <button
                                                            id={`view-${b.id}`}
                                                            onClick={() => setSelected(b)}
                                                            className="px-2.5 py-1 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 transition text-xs"
                                                        >
                                                            Detail
                                                        </button>
                                                        {b.status === "Pending" && (
                                                            <>
                                                                <button
                                                                    id={`approve-${b.id}`}
                                                                    onClick={() => setConfirmAction({ booking: b, action: "approve" })}
                                                                    className="px-2.5 py-1 rounded-lg bg-green-500 hover:bg-green-600 text-white transition text-xs font-semibold"
                                                                >
                                                                    Approve
                                                                </button>
                                                                <button
                                                                    id={`reject-${b.id}`}
                                                                    onClick={() => setConfirmAction({ booking: b, action: "reject" })}
                                                                    className="px-2.5 py-1 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 transition text-xs font-semibold"
                                                                >
                                                                    Reject
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* ── Detail Modal ── */}
            {selectedBooking && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4"
                    onClick={() => setSelected(null)}
                >
                    <div
                        className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="bg-[#1A3A5C] px-6 py-5 flex items-start justify-between">
                            <div>
                                <div className="text-white/60 text-xs font-mono">{selectedBooking.id}</div>
                                <div className="text-white font-bold text-lg">{selectedBooking.vehicle}</div>
                                <div className="text-white/50 text-xs mt-0.5">
                                    Submitted: {selectedBooking.submittedAt}
                                </div>
                            </div>
                            <button
                                id="modal-close"
                                onClick={() => setSelected(null)}
                                className="text-white/50 hover:text-white text-xl leading-none mt-1"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="px-6 py-5 space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    ["Customer",       selectedBooking.customer],
                                    ["Phone",          selectedBooking.phone],
                                    ["Vehicle Type",   selectedBooking.type],
                                    ["Plate",          selectedBooking.plate],
                                    ["Pick-up Date",   formatDate(selectedBooking.startDate)],
                                    ["Return Date",    formatDate(selectedBooking.endDate)],
                                    ["Duration",       `${selectedBooking.days} day(s)`],
                                    ["Driver Option",  selectedBooking.driver],
                                    ["Pick-up Location", selectedBooking.pickupLocation],
                                    ["Payment Status", selectedBooking.paymentStatus],
                                ].map(([label, value]) => (
                                    <div key={label} className="bg-gray-50 rounded-lg px-3 py-2.5">
                                        <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                                        <div className="text-sm font-semibold text-gray-700">{value}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-[#1A3A5C]/5 rounded-xl px-4 py-3 flex items-center justify-between">
                                <span className="text-sm text-gray-500 font-medium">Total Cost</span>
                                <span className="text-xl font-bold text-[#1A3A5C]">
                                    {formatRp(selectedBooking.total)}
                                </span>
                            </div>

                            {/* Modal Actions */}
                            <div className="flex gap-2 pt-1">
                                <button
                                    onClick={() => setSelected(null)}
                                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                                >
                                    Close
                                </button>
                                {selectedBooking.status === "Pending" && (
                                    <>
                                        <button
                                            id="modal-approve"
                                            onClick={() => setConfirmAction({ booking: selectedBooking, action: "approve" })}
                                            className="flex-1 py-2.5 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition"
                                        >
                                            ✔ Approve
                                        </button>
                                        <button
                                            id="modal-reject"
                                            onClick={() => setConfirmAction({ booking: selectedBooking, action: "reject" })}
                                            className="flex-1 py-2.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition"
                                        >
                                            ✕ Reject
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Confirm Dialog ── */}
            {confirmAction && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60] px-4"
                    onClick={() => setConfirmAction(null)}
                >
                    <div
                        className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="text-4xl mb-3">
                            {confirmAction.action === "approve" ? "✅" : "❌"}
                        </div>
                        <h2 className="text-base font-bold text-gray-800 mb-1">
                            {confirmAction.action === "approve" ? "Approve Booking?" : "Reject Booking?"}
                        </h2>
                        <p className="text-sm text-gray-500 mb-5">
                            {confirmAction.action === "approve"
                                ? `Booking ${confirmAction.booking.id} by ${confirmAction.booking.customer} will be confirmed.`
                                : `Booking ${confirmAction.booking.id} by ${confirmAction.booking.customer} will be rejected and cancelled.`}
                        </p>
                        <div className="flex gap-3">
                            <button
                                id="confirm-cancel"
                                onClick={() => setConfirmAction(null)}
                                className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                            >
                                Back
                            </button>
                            <button
                                id="confirm-submit"
                                onClick={() => applyAction(confirmAction.booking.id, confirmAction.action)}
                                className={`flex-1 py-2.5 rounded-lg text-white text-sm font-bold transition ${
                                    confirmAction.action === "approve"
                                        ? "bg-green-500 hover:bg-green-600"
                                        : "bg-red-500 hover:bg-red-600"
                                }`}
                            >
                                {confirmAction.action === "approve" ? "Yes, Approve" : "Yes, Reject"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
