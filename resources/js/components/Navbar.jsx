import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const isActive = (path) => location.pathname === path;

    // Close dropdown when clicking outside
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const handleLogout = async () => {
        await logout();
        setDropdownOpen(false);
        navigate("/login");
    };

    const navItem = (path, label, id) => (
        <button
            id={id}
            onClick={() => navigate(path)}
            className={`text-sm px-3 py-1.5 rounded-lg transition ${
                isActive(path)
                    ? "text-white bg-white/15"
                    : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="bg-[#1A3A5C] px-6 h-13 flex items-center justify-between">
            {/* Logo */}
            <div
                className="text-white font-bold text-base cursor-pointer"
                onClick={() => navigate("/vehicles")}
            >
                Drive<span className="text-orange-400">Rent</span>
            </div>

            {/* Nav Links */}
            <div className="flex items-center gap-1">
                {navItem("/vehicles",    "Vehicles",  "nav-vehicles")}
                {navItem("/booking",     "Book Now",  "nav-booking")}
                {navItem("/my-bookings", "My Orders", "nav-my-orders")}
            </div>

            {/* User Avatar Dropdown */}
            <div className="relative" ref={dropdownRef}>
                <button
                    id="nav-avatar"
                    onClick={() => setDropdownOpen((v) => !v)}
                    className="flex items-center gap-2 hover:bg-white/10 rounded-lg px-2 py-1.5 transition"
                >
                    <div className="w-7 h-7 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">
                        {user?.initials ?? "?"}
                    </div>
                    <span className="text-white/80 text-sm">{user?.name ?? "Guest"}</span>
                    <span className={`text-white/50 text-xs transition-transform ${dropdownOpen ? "rotate-180" : ""}`}>▾</span>
                </button>

                {dropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                        {/* User info */}
                        <div className="px-4 py-3 border-b border-gray-100">
                            <div className="text-xs font-bold text-gray-800">{user?.name}</div>
                            <div className="text-xs text-gray-400">{user?.email}</div>
                        </div>

                        {/* Menu items */}
                        {[
                            ["/my-bookings", "📋 My Orders",  "dd-my-orders"],
                            ["/profile",     "👤 My Profile", "dd-profile"],
                            ["/payment",     "💳 Payment",    "dd-payment"],
                        ].map(([path, label, id]) => (
                            <button
                                key={path}
                                id={id}
                                onClick={() => { navigate(path); setDropdownOpen(false); }}
                                className="w-full text-left px-4 py-2.5 text-xs text-gray-600 hover:bg-gray-50 transition flex items-center gap-2"
                            >
                                {label}
                            </button>
                        ))}

                        {/* Logout */}
                        <div className="border-t border-gray-100">
                            <button
                                id="dd-logout"
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2.5 text-xs text-red-500 hover:bg-red-50 transition"
                            >
                                🚪 Logout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
