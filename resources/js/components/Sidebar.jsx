import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const menuRef = useRef(null);

    const isAdmin = user?.role === "admin";
    const isActive = (path) => location.pathname === path;

    const ROLE_LABELS = { admin: "Administrator", staff: "Staff", customer: "Customer" };
    const ROLE_COLORS = { admin: "bg-purple-100 text-purple-700", staff: "bg-blue-100 text-blue-700", customer: "bg-orange-100 text-orange-700" };

    useEffect(() => {
        const handler = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setUserMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const navItem = (path, icon, label) => (
        <div
            onClick={() => navigate(path)}
            className={`flex items-center gap-2.5 px-5 py-2.5 cursor-pointer text-sm transition
                ${isActive(path)
                    ? "text-white bg-white/10 border-l-4 border-orange-400"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
        >
            <span>{icon}</span> {label}
        </div>
    );

    return (
        <div className="w-56 bg-[#1A3A5C] flex flex-col flex-shrink-0 sticky top-0 h-screen">
            {/* Logo */}
            <div className="px-5 py-5 border-b border-white/10">
                <div className="text-white font-bold text-base">
                    Drive<span className="text-orange-400">Rent</span>
                </div>
                <div className="text-white/40 text-xs mt-0.5">Management System</div>
            </div>

            {/* Nav */}
            <nav className="flex-1 py-3 overflow-y-auto">
                <div className="text-white/40 text-xs font-semibold px-5 py-2 tracking-widest uppercase">Main</div>
                {navItem("/dashboard", "📊", "Dashboard")}
                {isAdmin && navItem("/fleet", "🚗", "Fleet Management")}
                {navItem("/bookings", "📋", "Booking Management")}
                {navItem("/returns", "🔄", "Return Processing")}

                {isAdmin && (
                    <>
                        <div className="text-white/40 text-xs font-semibold px-5 py-2 tracking-widest uppercase mt-2">Management</div>
                        {navItem("/users", "👥", "User Accounts")}
                        {navItem("/pricing", "💰", "Pricing & Tariff")}
                        {navItem("/reports", "📈", "Reports")}

                        <div className="text-white/40 text-xs font-semibold px-5 py-2 tracking-widest uppercase mt-2">System</div>
                        {navItem("/settings", "⚙️", "Settings")}
                    </>
                )}
            </nav>

            {/* User Section — clickable with popup */}
            <div className="relative border-t border-white/10" ref={menuRef}>

                {/* Popup — appears above the user row */}
                {userMenuOpen && (
                    <div className="absolute bottom-full left-3 right-3 mb-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                        <div className="px-4 py-3 border-b border-gray-100">
                            <div className="text-xs font-bold text-gray-800">{user?.name}</div>
                            <div className="text-xs text-gray-400">{user?.email}</div>
                            <span className={`inline-block mt-1.5 text-xs font-semibold px-2 py-0.5 rounded-full ${ROLE_COLORS[user?.role]}`}>
                                {ROLE_LABELS[user?.role]}
                            </span>
                        </div>
                        {isAdmin && (
                            <button
                                id="sidebar-settings"
                                onClick={() => { navigate("/settings"); setUserMenuOpen(false); }}
                                className="w-full text-left px-4 py-2.5 text-xs text-gray-600 hover:bg-gray-50 transition flex items-center gap-2"
                            >
                                ⚙️ Settings
                            </button>
                        )}
                        <div className="border-t border-gray-100">
                            <button
                                id="sidebar-logout"
                                onClick={() => { logout(); navigate("/login"); setUserMenuOpen(false); }}
                                className="w-full text-left px-4 py-2.5 text-xs text-red-500 hover:bg-red-50 transition flex items-center gap-2"
                            >
                                🚪 Logout
                            </button>
                        </div>
                    </div>
                )}

                {/* Clickable user row */}
                <button
                    id="sidebar-user-menu"
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="w-full px-5 py-4 flex items-center gap-3 hover:bg-white/5 transition text-left"
                >
                    <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {user?.initials ?? "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-white text-xs font-semibold truncate">{user?.name}</div>
                        <div className="text-white/40 text-xs">{ROLE_LABELS[user?.role]}</div>
                    </div>
                    <span className={`text-white/40 text-xs flex-shrink-0 transition-transform ${userMenuOpen ? "rotate-180" : ""}`}>
                        ▾
                    </span>
                </button>
            </div>
        </div>
    );
}

