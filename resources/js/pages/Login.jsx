import React, { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { useAuth, ROLE_HOME } from "../contexts/AuthContext";

export default function Login() {
    const navigate = useNavigate();
    const { login, user } = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Already logged in → redirect to role home
    if (user) {
        return <Navigate to={ROLE_HOME[user.role]} replace />;
    }

    const handleLogin = (e) => {
        e.preventDefault();
        setError("");
        if (!username.trim() || !password.trim()) {
            setError("Email and password are required.");
            return;
        }
        setLoading(true);
        setTimeout(() => {
            const result = login(username.trim(), password);
            setLoading(false);
            if (result.success) {
                navigate(ROLE_HOME[result.user.role], { replace: true });
            } else {
                setError(result.message);
            }
        }, 600); // simulate network delay
    };

    // Role badge helper shown in the hint box
    const HINTS = [
        { role: "Admin", username: "admin@driverent.com", password: "admin123", color: "bg-purple-100 text-purple-700" },
        { role: "Staff", username: "staff@driverent.com", password: "staff123", color: "bg-blue-100 text-blue-700" },
        { role: "Customer", username: "budi@email.com", password: "budi123", color: "bg-orange-100 text-orange-700" },
    ];

    return (
        <div className="min-h-screen flex">
            {/* ── Left Panel ── */}
            <div className="w-5/12 bg-[#1A3A5C] flex flex-col justify-between p-12">
                <div className="text-white text-xl font-bold">
                    Drive<span className="text-orange-400">Rent</span>
                </div>
                <div>
                    <h2 className="text-white text-3xl font-bold leading-snug">
                        Trusted Vehicle Rental Solution
                    </h2>
                    <p className="text-white/60 text-sm mt-3">
                        One login for all — customers, staff, and admins enter through the same page.
                    </p>
                    <div className="flex gap-3 mt-6 flex-wrap">
                        <span className="bg-white/10 text-white text-xs px-3 py-2 rounded-lg">🚗 120+ Vehicles</span>
                        <span className="bg-white/10 text-white text-xs px-3 py-2 rounded-lg">📋 Booking Real-time</span>
                        <span className="bg-white/10 text-white text-xs px-3 py-2 rounded-lg">👥 Multi-role</span>
                    </div>

                    {/* Demo hint */}
                    <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-4">
                        <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3">Demo Accounts</p>
                        <div className="space-y-2">
                            {HINTS.map((h) => (
                                <div key={h.role} className="flex items-center justify-between">
                                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${h.color}`}>{h.role}</span>
                                    <span className="text-white/60 text-xs font-mono">
                                        {h.username} / {h.password}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => { setUsername(h.username); setPassword(h.password); }}
                                        className="text-xs text-orange-400 hover:text-orange-300 font-semibold transition"
                                    >
                                        Use →
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="text-white/20 text-xs">© 2026 DriveRent Indonesia</div>
            </div>

            {/* ── Right Panel ── */}
            <div className="flex-1 flex flex-col justify-center px-12 bg-white max-w-lg mx-auto">
                <h3 className="text-2xl font-bold text-gray-800 mb-1">Welcome Back</h3>
                <p className="text-sm text-gray-500 mb-8">
                    Sign in with your email and password. The system will route you based on your role.
                </p>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-xs font-semibold px-4 py-3 rounded-xl mb-4 flex items-center gap-2">
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Email</label>
                        <input
                            id="input-username"
                            type="email"
                            value={username}
                            onChange={(e) => { setUsername(e.target.value); setError(""); }}
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]/30 focus:border-[#1A3A5C] transition"
                            placeholder="email@example.com"
                            autoComplete="email"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Password</label>
                        <div className="relative">
                            <input
                                id="input-password"
                                type={showPw ? "text" : "password"}
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3A5C]/30 focus:border-[#1A3A5C] transition"
                                placeholder="••••••••"
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPw((v) => !v)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm"
                            >
                                {showPw ? "🙈" : "👁️"}
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <a href="#" className="text-xs text-[#1A3A5C] hover:underline">Forgot password?</a>
                    </div>

                    <button
                        id="btn-login"
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#1A3A5C] text-white py-2.5 rounded-xl text-sm font-bold hover:bg-[#15304e] transition disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                </svg>
                                Processing...
                            </>
                        ) : "Sign In"}
                    </button>
                </form>

                <div className="text-center text-xs text-gray-400 my-5">or</div>
                <p className="text-center text-xs text-gray-500">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-[#1A3A5C] font-semibold hover:underline">
                        Sign up here
                    </Link>
                </p>
            </div>
        </div>
    );
}