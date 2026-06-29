import React from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

export default function Dashboard() {
    const navigate = useNavigate();

    const stats = [
        { label: "Active Orders", value: "24", delta: "↑ 3 from yesterday", accent: true },
        { label: "Available Vehicles", value: "38", delta: "out of 62 units", accent: false },
        { label: "Currently Rented", value: "19", delta: "5 due today", accent: false },
        { label: "Est. Revenue (Apr)", value: "Rp 84.5M", delta: "↑ 12% vs last month", accent: false },
    ];

    const recentOrders = [
        { name: "Budi Santoso", vehicle: "Toyota Avanza", status: "Pending", color: "bg-yellow-100 text-yellow-800" },
        { name: "Siti Rahayu", vehicle: "Honda CR-V", status: "Confirmed", color: "bg-blue-100 text-blue-800" },
        { name: "Ahmad Fauzi", vehicle: "Daihatsu Xenia", status: "Active", color: "bg-green-100 text-green-800" },
        { name: "Rina Dewi", vehicle: "Mitsubishi Xpander", status: "Active", color: "bg-green-100 text-green-800" },
        { name: "Hendra W.", vehicle: "Toyota Innova", status: "Completed", color: "bg-gray-100 text-gray-600" },
    ];

    const fleetStatus = [
        { label: "Available", value: 38, total: 62, color: "bg-green-600" },
        { label: "Currently Rented", value: 19, total: 62, color: "bg-[#1A3A5C]" },
        { label: "Under Maintenance", value: 5, total: 62, color: "bg-red-500" },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between">
                    <h1 className="text-base font-bold text-gray-800">Dashboard</h1>
                    <span className="text-xs text-gray-400">
                        {new Date().toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>
                </div>
                <div className="p-6">
                    {/* Stat Cards */}
                    <div className="grid grid-cols-4 gap-3 mb-5">
                        {stats.map((s, i) => (
                            <StatCard key={i} {...s} />
                        ))}
                    </div>

                    {/* Two Col */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Recent Orders */}
                        <div className="bg-white rounded-xl border border-gray-100 p-4">
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-sm font-bold text-gray-800">Recent Orders</h2>
                                <button className="text-xs text-gray-400 border border-gray-200 px-2.5 py-1 rounded-md">View all</button>
                            </div>
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="text-left py-2 text-gray-400 font-medium">Customer</th>
                                        <th className="text-left py-2 text-gray-400 font-medium">Vehicle</th>
                                        <th className="text-left py-2 text-gray-400 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map((o, i) => (
                                        <tr key={i} className="border-b border-gray-50 last:border-0">
                                            <td className="py-2 text-gray-700">{o.name}</td>
                                            <td className="py-2 text-gray-700">{o.vehicle}</td>
                                            <td className="py-2">
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${o.color}`}>{o.status}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Fleet Status */}
                        <div className="bg-white rounded-xl border border-gray-100 p-4">
                            <h2 className="text-sm font-bold text-gray-800 mb-3">Fleet Status</h2>
                            <div className="flex flex-col gap-3">
                                {fleetStatus.map((f, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-gray-600">{f.label}</span>
                                            <span className="font-semibold">{f.value} units</span>
                                        </div>
                                        <div className="h-1.5 bg-gray-100 rounded-full">
                                            <div
                                                className={`h-full rounded-full ${f.color}`}
                                                style={{ width: `${Math.round((f.value / f.total) * 100)}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}