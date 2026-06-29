import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Vehicles() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("All");
    const [filterSeats, setFilterSeats] = useState("All");
    const [sortBy, setSortBy] = useState("default");

    const vehicles = [
        {
            id: 1,
            name: "Toyota Avanza",
            year: "2023",
            color: "Black",
            plate: "B 1234 AB",
            type: "MPV",
            seats: 7,
            price: 350000,
            transmission: "Automatic",
            fuel: "Petrol",
            status: "Available",
            features: ["AC", "Bluetooth", "USB Charger"],
        },
        {
            id: 2,
            name: "Honda CR-V",
            year: "2022",
            color: "White",
            plate: "D 5678 CD",
            type: "SUV",
            seats: 5,
            price: 600000,
            transmission: "Automatic",
            fuel: "Petrol",
            status: "Rented",
            features: ["AC", "Sunroof", "Leather Seats", "Bluetooth"],
        },
        {
            id: 3,
            name: "Toyota Innova",
            year: "2023",
            color: "Silver",
            plate: "B 9012 EF",
            type: "MPV",
            seats: 7,
            price: 500000,
            transmission: "Manual",
            fuel: "Diesel",
            status: "Available",
            features: ["AC", "Bluetooth", "Rear Camera"],
        },
        {
            id: 4,
            name: "Daihatsu Xenia",
            year: "2021",
            color: "Red",
            plate: "E 3456 GH",
            type: "MPV",
            seats: 7,
            price: 300000,
            transmission: "Manual",
            fuel: "Petrol",
            status: "Maintenance",
            features: ["AC", "USB Charger"],
        },
        {
            id: 5,
            name: "Mitsubishi Xpander",
            year: "2023",
            color: "Gray",
            plate: "F 7890 IJ",
            type: "MPV",
            seats: 7,
            price: 450000,
            transmission: "Automatic",
            fuel: "Petrol",
            status: "Available",
            features: ["AC", "Bluetooth", "Rear Camera", "USB Charger"],
        },
        {
            id: 6,
            name: "Honda Brio",
            year: "2023",
            color: "Blue",
            plate: "G 1122 KL",
            type: "City Car",
            seats: 4,
            price: 220000,
            transmission: "Automatic",
            fuel: "Petrol",
            status: "Available",
            features: ["AC", "Bluetooth"],
        },
        {
            id: 7,
            name: "Toyota Rush",
            year: "2022",
            color: "White",
            plate: "H 3344 MN",
            type: "SUV",
            seats: 7,
            price: 520000,
            transmission: "Automatic",
            fuel: "Petrol",
            status: "Available",
            features: ["AC", "Bluetooth", "Rear Camera"],
        },
        {
            id: 8,
            name: "Suzuki Ertiga",
            year: "2023",
            color: "Beige",
            plate: "B 5566 OP",
            type: "MPV",
            seats: 7,
            price: 380000,
            transmission: "Automatic",
            fuel: "Petrol",
            status: "Available",
            features: ["AC", "Bluetooth", "USB Charger"],
        },
    ];

    const typeColor = {
        MPV: "bg-blue-100 text-blue-700",
        SUV: "bg-orange-100 text-orange-700",
        "City Car": "bg-purple-100 text-purple-700",
    };

    const statusColor = {
        Available: "bg-green-100 text-green-700",
        Rented: "bg-yellow-100 text-yellow-700",
        Maintenance: "bg-red-100 text-red-700",
    };

    const formatRp = (val) => `Rp ${val.toLocaleString("id-ID")}`;

    const filtered = vehicles
        .filter((v) => {
            const matchSearch =
                v.name.toLowerCase().includes(search.toLowerCase()) ||
                v.type.toLowerCase().includes(search.toLowerCase());
            const matchType = filterType === "All" || v.type === filterType;
            const matchSeats =
                filterSeats === "All" ||
                (filterSeats === "4" && v.seats <= 4) ||
                (filterSeats === "7" && v.seats >= 7);
            return matchSearch && matchType && matchSeats;
        })
        .sort((a, b) => {
            if (sortBy === "price-asc") return a.price - b.price;
            if (sortBy === "price-desc") return b.price - a.price;
            if (sortBy === "name") return a.name.localeCompare(b.name);
            return 0;
        });

    const availableCount = vehicles.filter((v) => v.status === "Available").length;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero Banner */}
            <div className="bg-[#1A3A5C] px-6 pt-8 pb-10">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-white text-2xl font-bold mb-1">Find Your Perfect Rental Car</h1>
                    <p className="text-white/60 text-sm mb-5">
                        {availableCount} vehicles available for rent today
                    </p>
                    {/* Search Bar */}
                    <div className="flex gap-3">
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                            <input
                                type="text"
                                placeholder="Search by vehicle name or type..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="bg-white border-0 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        >
                            <option value="All">All Types</option>
                            <option value="MPV">MPV</option>
                            <option value="SUV">SUV</option>
                            <option value="City Car">City Car</option>
                        </select>
                        <select
                            value={filterSeats}
                            onChange={(e) => setFilterSeats(e.target.value)}
                            className="bg-white border-0 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        >
                            <option value="All">All Capacities</option>
                            <option value="4">Up to 4 Seats</option>
                            <option value="7">7 Seats</option>
                        </select>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-white border-0 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        >
                            <option value="default">Sort: Default</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="name">Name: A–Z</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Vehicle Grid */}
            <div className="max-w-6xl mx-auto px-6 py-6">
                <p className="text-xs text-gray-400 mb-4">
                    Showing <span className="font-semibold text-gray-700">{filtered.length}</span> vehicle{filtered.length !== 1 ? "s" : ""}
                </p>

                {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <span className="text-4xl mb-3">🔍</span>
                        <p className="text-gray-500 font-medium">No vehicles found</p>
                        <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-5">
                        {filtered.map((v) => (
                            <div
                                key={v.id}
                                className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
                            >
                                {/* Vehicle Image Area */}
                                <div className="bg-gradient-to-br from-gray-100 to-gray-50 h-36 flex items-center justify-center relative">
                                    <span className="text-7xl group-hover:scale-110 transition-transform duration-300">🚗</span>
                                    <div className="absolute top-3 left-3">
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${typeColor[v.type]}`}>
                                            {v.type}
                                        </span>
                                    </div>
                                    <div className="absolute top-3 right-3">
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColor[v.status]}`}>
                                            {v.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="p-4">
                                    <h3 className="font-bold text-gray-800 text-sm">{v.name}</h3>
                                    <p className="text-xs text-gray-400 mb-2">{v.year} · {v.color}</p>

                                    {/* Specs Row */}
                                    <div className="flex gap-3 mb-3 text-xs text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <span>👤</span> {v.seats} Seats
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <span>⚙️</span> {v.transmission}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <span>⛽</span> {v.fuel}
                                        </span>
                                    </div>

                                    {/* Features */}
                                    <div className="flex flex-wrap gap-1 mb-3">
                                        {v.features.map((f, i) => (
                                            <span key={i} className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-full">
                                                {f}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Price + CTA */}
                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                        <div>
                                            <span className="text-lg font-bold text-[#1A3A5C]">{formatRp(v.price)}</span>
                                            <span className="text-xs text-gray-400"> / day</span>
                                        </div>
                                        <button
                                            onClick={() => v.status === "Available" && navigate("/booking")}
                                            disabled={v.status !== "Available"}
                                            className={`text-sm font-semibold px-4 py-2 rounded-lg transition ${
                                                v.status === "Available"
                                                    ? "bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
                                                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                                            }`}
                                        >
                                            {v.status === "Available" ? "Book Now" : v.status}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 mt-8 py-5 text-center text-xs text-gray-400">
                © 2026 DriveRent Management System. All rights reserved.
            </div>
        </div>
    );
}
