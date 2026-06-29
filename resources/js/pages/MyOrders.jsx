import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const bookings = [
    {
        id: "BK-20260001",
        vehicle: "Toyota Avanza",
        type: "MPV",
        plate: "B 1234 AB",
        startDate: "2026-04-10",
        endDate: "2026-04-13",
        days: 3,
        pricePerDay: 350000,
        total: 1050000,
        status: "Completed",
        pickupLocation: "Kantor Pusat – Jl. Sudirman No.12",
        driver: "Self Drive",
        paymentStatus: "Paid",
    },
    {
        id: "BK-20260002",
        vehicle: "Mitsubishi Xpander",
        type: "MPV",
        plate: "F 7890 IJ",
        startDate: "2026-04-20",
        endDate: "2026-04-23",
        days: 3,
        pricePerDay: 450000,
        total: 1350000,
        status: "Active",
        pickupLocation: "Bandara Soekarno-Hatta T2",
        driver: "Self Drive",
        paymentStatus: "Paid",
    },
    {
        id: "BK-20260003",
        vehicle: "Honda CR-V",
        type: "SUV",
        plate: "D 5678 CD",
        startDate: "2026-05-01",
        endDate: "2026-05-03",
        days: 2,
        pricePerDay: 600000,
        total: 1200000,
        status: "Pending",
        pickupLocation: "Kantor Pusat – Jl. Sudirman No.12",
        driver: "With Driver",
        paymentStatus: "Awaiting Payment",
    },
    {
        id: "BK-20260004",
        vehicle: "Honda Brio",
        type: "City Car",
        plate: "G 1122 KL",
        startDate: "2026-03-05",
        endDate: "2026-03-06",
        days: 1,
        pricePerDay: 220000,
        total: 220000,
        status: "Cancelled",
        pickupLocation: "Kantor Pusat – Jl. Sudirman No.12",
        driver: "Self Drive",
        paymentStatus: "Refunded",
    },
];

const statusConfig = {
    Active: {
        label: "Active",
        dot: "bg-green-400",
        badge: "bg-green-100 text-green-700",
        icon: "🟢",
    },
    Completed: {
        label: "Completed",
        dot: "bg-blue-400",
        badge: "bg-blue-100 text-blue-700",
        icon: "✅",
    },
    Pending: {
        label: "Pending",
        dot: "bg-yellow-400",
        badge: "bg-yellow-100 text-yellow-700",
        icon: "🕐",
    },
    Cancelled: {
        label: "Cancelled",
        dot: "bg-red-400",
        badge: "bg-red-100 text-red-700",
        icon: "❌",
    },
};

const paymentConfig = {
    Paid: "bg-green-50 text-green-600",
    "Awaiting Payment": "bg-yellow-50 text-yellow-600",
    Refunded: "bg-gray-100 text-gray-500",
};

const formatRp = (val) => `Rp ${val.toLocaleString("id-ID")}`;
const formatDate = (d) =>
    new Date(d).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

export default function MyOrders() {
    const navigate = useNavigate();
    const [filterStatus, setFilterStatus] = useState("All");
    const [selectedBooking, setSelectedBooking] = useState(null);

    const filtered =
        filterStatus === "All"
            ? bookings
            : bookings.filter((b) => b.status === filterStatus);

    const counts = {
        All: length,
        Active: bookings.filter((b) => b.status === "Active").length,
        Pending: bookings.filter((b) => b.status === "Pending").length,
        Completed: bookings.filter((b) => b.status === "Completed").length,
        Cancelled: bookings.filter((b) => b.status === "Cancelled").length,
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero */}
            <div className="bg-[#1A3A5C] px-6 pt-8 pb-10">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-white text-2xl font-bold mb-1">My Bookings</h1>
                    <p className="text-white/60 text-sm">
                        Track and manage all your rental history
                    </p>

                    {/* Summary Pills */}
                    <div className="flex gap-3 mt-5 flex-wrap">
                        {["All", "Active", "Pending", "Completed", "Cancelled"].map((s) => (
                            <button
                                key={s}
                                id={`filter-${s.toLowerCase()}`}
                                onClick={() => setFilterStatus(s)}
                                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition
                                    ${filterStatus === s
                                        ? "bg-orange-500 text-white"
                                        : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                                    }`}
                            >
                                {s}
                                <span
                                    className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${filterStatus === s
                                        ? "bg-white/20 text-white"
                                        : "bg-white/10 text-white/50"
                                        }`}
                                >
                                    {counts[s]}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Booking List */}
            <div className="max-w-4xl mx-auto px-6 py-6 space-y-4">
                {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <span className="text-5xl mb-4">📭</span>
                        <p className="text-gray-500 font-semibold">No bookings found</p>
                        <p className="text-gray-400 text-sm mt-1">
                            You have no {filterStatus.toLowerCase()} bookings yet.
                        </p>
                        <button
                            onClick={() => navigate("/vehicles")}
                            className="mt-5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                        >
                            Browse Vehicles
                        </button>
                    </div>
                ) : (
                    filtered.map((b) => {
                        const st = statusConfig[b.status];
                        return (
                            <div
                                key={b.id}
                                className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                            >
                                {/* Top Status Bar */}
                                <div
                                    className={`h-1 w-full ${b.status === "Active"
                                        ? "bg-green-400"
                                        : b.status === "Completed"
                                            ? "bg-blue-400"
                                            : b.status === "Pending"
                                                ? "bg-yellow-400"
                                                : "bg-red-300"
                                        }`}
                                />

                                <div className="p-5">
                                    {/* Header Row */}
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-gray-400 font-mono">{b.id}</span>
                                                <span
                                                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${st.badge}`}
                                                >
                                                    {st.icon} {st.label}
                                                </span>
                                            </div>
                                            <h3 className="text-gray-800 font-bold text-base mt-1">
                                                {b.vehicle}
                                            </h3>
                                            <p className="text-xs text-gray-400">
                                                {b.type} · {b.plate}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-bold text-[#1A3A5C]">
                                                {formatRp(b.total)}
                                            </div>
                                            <div className="text-xs text-gray-400">
                                                {b.days} day{b.days > 1 ? "s" : ""} ·{" "}
                                                {formatRp(b.pricePerDay)}/day
                                            </div>
                                        </div>
                                    </div>

                                    {/* Details Row */}
                                    <div className="grid grid-cols-3 gap-3 bg-gray-50 rounded-lg px-4 py-3 text-xs text-gray-500 mb-3">
                                        <div>
                                            <div className="text-gray-400 mb-0.5">Pick-up Date</div>
                                            <div className="font-semibold text-gray-700">
                                                {formatDate(b.startDate)}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-gray-400 mb-0.5">Return Date</div>
                                            <div className="font-semibold text-gray-700">
                                                {formatDate(b.endDate)}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-gray-400 mb-0.5">Driver Option</div>
                                            <div className="font-semibold text-gray-700">{b.driver}</div>
                                        </div>
                                    </div>

                                    {/* Location & Payment */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                            <span>📍</span>
                                            <span>{b.pickupLocation}</span>
                                        </div>
                                        <span
                                            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${paymentConfig[b.paymentStatus]
                                                }`}
                                        >
                                            💳 {b.paymentStatus}
                                        </span>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                                        <button
                                            id={`detail-${b.id}`}
                                            onClick={() => setSelectedBooking(b)}
                                            className="flex-1 text-sm font-semibold text-[#1A3A5C] border border-[#1A3A5C]/20 hover:bg-[#1A3A5C]/5 py-2 rounded-lg transition"
                                        >
                                            View Detail
                                        </button>
                                        {b.status === "Pending" && (
                                            <button
                                                id={`pay-${b.id}`}
                                                onClick={() => navigate("/payment")}
                                                className="flex-1 text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg transition"
                                            >
                                                Pay Now
                                            </button>
                                        )}
                                        {b.status === "Active" && (
                                            <button
                                                id={`extend-${b.id}`}
                                                className="flex-1 text-sm font-semibold bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
                                            >
                                                Extend Rental
                                            </button>
                                        )}
                                        {b.status === "Pending" && (
                                            <button
                                                id={`cancel-${b.id}`}
                                                className="px-4 text-sm font-semibold text-red-500 border border-red-200 hover:bg-red-50 py-2 rounded-lg transition"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Book More CTA */}
            {filtered.length > 0 && (
                <div className="max-w-4xl mx-auto px-6 pb-10">
                    <button
                        id="btn-browse-more"
                        onClick={() => navigate("/vehicles")}
                        className="w-full py-3 rounded-xl border-2 border-dashed border-gray-200 text-gray-400 text-sm font-semibold hover:border-orange-300 hover:text-orange-500 transition"
                    >
                        + Book Another Vehicle
                    </button>
                </div>
            )}

            {/* Detail Modal */}
            {selectedBooking && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4"
                    onClick={() => setSelectedBooking(null)}
                >
                    <div
                        className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="bg-[#1A3A5C] px-6 py-5">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-white/60 text-xs font-mono">
                                        {selectedBooking.id}
                                    </div>
                                    <div className="text-white font-bold text-lg">
                                        {selectedBooking.vehicle}
                                    </div>
                                </div>
                                <button
                                    id="modal-close"
                                    onClick={() => setSelectedBooking(null)}
                                    className="text-white/50 hover:text-white text-xl leading-none"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="px-6 py-5 space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    ["Vehicle Type", selectedBooking.type],
                                    ["Plate Number", selectedBooking.plate],
                                    ["Pick-up Date", formatDate(selectedBooking.startDate)],
                                    ["Return Date", formatDate(selectedBooking.endDate)],
                                    ["Duration", `${selectedBooking.days} day(s)`],
                                    ["Driver Option", selectedBooking.driver],
                                    ["Pick-up Location", selectedBooking.pickupLocation],
                                    ["Payment", selectedBooking.paymentStatus],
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

                            <div className="flex gap-2 pt-1">
                                <button
                                    onClick={() => setSelectedBooking(null)}
                                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                                >
                                    Close
                                </button>
                                {selectedBooking.status === "Completed" && (
                                    <button className="flex-1 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition">
                                        Book Again
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <div className="border-t border-gray-100 py-5 text-center text-xs text-gray-400">
                © 2026 DriveRent Management System. All rights reserved.
            </div>
        </div>
    );
}
