import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function FleetManagement() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("All");
    const [filterStatus, setFilterStatus] = useState("All");

    const [vehicles, setVehicles] = useState([
        { id: 1, name: "Toyota Avanza", year: "2023", color: "Black", plate: "B 1234 AB", type: "MPV", seats: 7, price: "Rp 350,000", status: "Available" },
        { id: 2, name: "Honda CR-V", year: "2022", color: "White", plate: "D 5678 CD", type: "SUV", seats: 5, price: "Rp 600,000", status: "Rented" },
        { id: 3, name: "Toyota Innova", year: "2023", color: "Silver", plate: "B 9012 EF", type: "MPV", seats: 7, price: "Rp 500,000", status: "Available" },
        { id: 4, name: "Daihatsu Xenia", year: "2021", color: "Red", plate: "E 3456 GH", type: "MPV", seats: 7, price: "Rp 300,000", status: "Maintenance" },
        { id: 5, name: "Mitsubishi Xpander", year: "2023", color: "Gray", plate: "F 7890 IJ", type: "MPV", seats: 7, price: "Rp 450,000", status: "Available" },
        { id: 6, name: "Honda Brio", year: "2023", color: "Blue", plate: "G 1122 KL", type: "City Car", seats: 4, price: "Rp 220,000", status: "Available" },
    ]);

    const [modal, setModal] = useState(null); // null | { mode: 'add' | 'edit', data? }
    const [form, setForm] = useState({ name: "", year: "", color: "", plate: "", type: "MPV", seats: 4, price: "", status: "Available" });

    const openAdd = () => {
        setForm({ name: "", year: "", color: "", plate: "", type: "MPV", seats: 4, price: "", status: "Available" });
        setModal({ mode: "add" });
    };

    const openEdit = (v) => {
        setForm({ ...v });
        setModal({ mode: "edit", data: v });
    };

    const handleSave = () => {
        if (modal.mode === "add") {
            setVehicles([...vehicles, { id: Date.now(), ...form, price: form.price.includes("Rp") ? form.price : `Rp ${form.price}` }]);
        } else {
            setVehicles(vehicles.map((v) => v.id === modal.data.id ? { ...v, ...form, price: form.price.includes("Rp") ? form.price : `Rp ${form.price}` } : v));
        }
        setModal(null);
    };

    const handleDelete = (id) => {
        if(confirm("Are you sure you want to delete this vehicle?")) {
            setVehicles(vehicles.filter(v => v.id !== id));
        }
    };

    const statusColor = {
        Available: "bg-green-100 text-green-800",
        Rented: "bg-yellow-100 text-yellow-800",
        Maintenance: "bg-red-100 text-red-800",
    };

    const typeColor = {
        MPV: "bg-blue-100 text-blue-800",
        SUV: "bg-orange-100 text-orange-800",
        "City Car": "bg-purple-100 text-purple-800",
    };

    const filtered = vehicles.filter((v) => {
        const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.plate.toLowerCase().includes(search.toLowerCase());
        const matchType = filterType === "All" || v.type === filterType;
        const matchStatus = filterStatus === "All" || v.status === filterStatus;
        return matchSearch && matchType && matchStatus;
    });

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between">
                    <h1 className="text-base font-bold text-gray-800">Fleet Management</h1>
                    <button
                        onClick={openAdd}
                        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
                    >
                        + Add Vehicle
                    </button>
                </div>
                <div className="p-6">
                    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 flex-wrap gap-3">
                            <input
                                type="text"
                                placeholder="Search vehicle or plate number..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-64 focus:outline-none focus:border-[#1A3A5C]"
                            />
                            <div className="flex gap-2">
                                <select
                                    value={filterType}
                                    onChange={(e) => setFilterType(e.target.value)}
                                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]"
                                >
                                    <option value="All">All Types</option>
                                    <option value="MPV">MPV</option>
                                    <option value="SUV">SUV</option>
                                    <option value="City Car">City Car</option>
                                </select>
                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]"
                                >
                                    <option value="All">All Status</option>
                                    <option value="Available">Available</option>
                                    <option value="Rented">Rented</option>
                                    <option value="Maintenance">Maintenance</option>
                                </select>
                            </div>
                        </div>

                        {/* Table */}
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Vehicle</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Plate Number</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Type</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Capacity</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Price/Day</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Status</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((v) => (
                                    <tr key={v.id} className="border-b border-gray-50 hover:bg-gray-50 transition last:border-0">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-11 h-7 bg-blue-50 rounded flex items-center justify-center text-lg">🚗</div>
                                                <div>
                                                    <div className="font-semibold text-gray-800 text-sm">{v.name}</div>
                                                    <div className="text-xs text-gray-400">{v.year} · {v.color}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 font-mono text-xs text-gray-600">{v.plate}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${typeColor[v.type]}`}>{v.type}</span>
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 text-xs">{v.seats} seats</td>
                                        <td className="px-4 py-3 font-semibold text-gray-800 text-sm">{v.price}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColor[v.status]}`}>{v.status}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex gap-2">
                                                <button onClick={() => openEdit(v)} className="text-xs border border-gray-200 px-2.5 py-1 rounded-md hover:bg-gray-50 transition text-gray-600">Edit</button>
                                                <button onClick={() => handleDelete(v.id)} className="text-xs border border-red-200 px-2.5 py-1 rounded-md hover:bg-red-50 transition text-red-500">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {/* Modal Add/Edit */}
            {modal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4" onClick={() => setModal(null)}>
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="bg-[#1A3A5C] px-6 py-5 flex items-center justify-between">
                            <h2 className="text-white font-bold">{modal.mode === "add" ? "Add Vehicle" : "Edit Vehicle"}</h2>
                            <button onClick={() => setModal(null)} className="text-white/50 hover:text-white text-xl">✕</button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Vehicle Name</label>
                                    <input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500" placeholder="e.g. Toyota Avanza" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Plate Number</label>
                                    <input type="text" value={form.plate} onChange={(e) => setForm({...form, plate: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500" placeholder="e.g. B 1234 AB" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Type</label>
                                    <select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500">
                                        <option value="MPV">MPV</option>
                                        <option value="SUV">SUV</option>
                                        <option value="City Car">City Car</option>
                                        <option value="Luxury">Luxury</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Year</label>
                                    <input type="text" value={form.year} onChange={(e) => setForm({...form, year: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500" placeholder="2023" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Color</label>
                                    <input type="text" value={form.color} onChange={(e) => setForm({...form, color: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500" placeholder="Black" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Capacity (Seats)</label>
                                    <input type="number" value={form.seats} onChange={(e) => setForm({...form, seats: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Price / Day</label>
                                    <input type="text" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500" placeholder="e.g. 350,000" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Status</label>
                                    <select value={form.status} onChange={(e) => setForm({...form, status: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500">
                                        <option value="Available">Available</option>
                                        <option value="Rented">Rented</option>
                                        <option value="Maintenance">Maintenance</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
                                <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition">Cancel</button>
                                <button onClick={handleSave} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-lg transition">Save Vehicle</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}