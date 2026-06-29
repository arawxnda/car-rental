import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

export default function Reports() {
    const [dateRange, setDateRange] = useState("This Month");

    const getSummaryCards = (range) => {
        const multipliers = { "Today": 0.05, "This Week": 0.25, "This Month": 1, "This Year": 12 };
        const m = multipliers[range] || 1;
        return [
            { label: "Total Revenue", value: `Rp ${(124.5 * m).toFixed(1)}M`, delta: "+15% from last period", accent: false },
            { label: "Total Bookings", value: Math.floor(142 * m).toString(), delta: "+8% from last period", accent: false },
            { label: "Avg. Rental Duration", value: "3.5 Days", delta: "-2% from last period", accent: false },
            { label: "Vehicle Utilization", value: "78%", delta: "+5% from last period", accent: false },
        ];
    };

    const getPopularVehicles = (range) => {
        const multipliers = { "Today": 0.05, "This Week": 0.25, "This Month": 1, "This Year": 12 };
        const m = multipliers[range] || 1;
        return [
            { name: "Toyota Avanza", bookings: Math.floor(45 * m) || 1, revenue: `Rp ${(15.7 * m).toFixed(1)}M`, type: "MPV" },
            { name: "Honda CR-V", bookings: Math.floor(28 * m) || 1, revenue: `Rp ${(16.8 * m).toFixed(1)}M`, type: "SUV" },
            { name: "Mitsubishi Xpander", bookings: Math.floor(32 * m) || 1, revenue: `Rp ${(14.4 * m).toFixed(1)}M`, type: "MPV" },
            { name: "Honda Brio", bookings: Math.floor(25 * m) || 1, revenue: `Rp ${(5.5 * m).toFixed(1)}M`, type: "City Car" },
        ];
    };

    const summaryCards = getSummaryCards(dateRange);
    const popularVehicles = getPopularVehicles(dateRange);

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between">
                    <h1 className="text-base font-bold text-gray-800">Financial & Usage Reports</h1>
                    <button className="bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold px-4 py-2 rounded-lg transition flex items-center gap-2">
                        <span>⬇️</span> Export CSV
                    </button>
                </div>
                <div className="p-6">
                    {/* Filters */}
                    <div className="flex items-center mb-6">
                        <div className="flex gap-2">
                            {["Today", "This Week", "This Month", "This Year"].map((range) => (
                                <button
                                    key={range}
                                    onClick={() => setDateRange(range)}
                                    className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
                                        dateRange === range
                                            ? "bg-[#1A3A5C] text-white"
                                            : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                                    }`}
                                >
                                    {range}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-4 gap-4 mb-6">
                        {summaryCards.map((card, i) => (
                            <StatCard key={i} {...card} />
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {/* Popular Vehicles */}
                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                            <h2 className="text-sm font-bold text-gray-800 mb-4">Most Popular Vehicles</h2>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="text-left pb-2 text-xs font-semibold text-gray-400 uppercase">Vehicle</th>
                                        <th className="text-left pb-2 text-xs font-semibold text-gray-400 uppercase">Type</th>
                                        <th className="text-left pb-2 text-xs font-semibold text-gray-400 uppercase">Bookings</th>
                                        <th className="text-right pb-2 text-xs font-semibold text-gray-400 uppercase">Revenue</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {popularVehicles.map((v, i) => (
                                        <tr key={i} className="border-b border-gray-50 last:border-0">
                                            <td className="py-3 font-medium text-gray-800">{v.name}</td>
                                            <td className="py-3">
                                                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">{v.type}</span>
                                            </td>
                                            <td className="py-3 text-gray-600">{v.bookings} times</td>
                                            <td className="py-3 text-right font-semibold text-gray-800">{v.revenue}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Revenue Chart Placeholder */}
                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col">
                            <h2 className="text-sm font-bold text-gray-800 mb-4">Revenue Overview</h2>
                            <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-100 rounded-lg bg-gray-50 min-h-[200px]">
                                <div className="text-center">
                                    <span className="text-3xl mb-2 block">📊</span>
                                    <p className="text-sm text-gray-400 font-medium">Chart visualization area</p>
                                    <p className="text-xs text-gray-400 mt-1">Integrate Chart.js or Recharts here</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
