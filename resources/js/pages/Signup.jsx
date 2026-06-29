import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate("/vehicles");
    };

    return (
        <div className="min-h-screen flex">
            {/* Left */}
            <div className="w-5/12 bg-[#1A3A5C] flex flex-col justify-between p-12">
                <div className="text-white text-xl font-bold">
                    Drive<span className="text-orange-400">Rent</span>
                </div>
                <div>
                    <h2 className="text-white text-3xl font-bold leading-snug">
                        Join and Start Renting Vehicles Today
                    </h2>
                    <p className="text-white/60 text-sm mt-3">
                        Register now and enjoy the ease of online vehicle booking.
                    </p>
                    <div className="flex gap-3 mt-6 flex-wrap">
                        <span className="bg-white/10 text-white text-xs px-3 py-2 rounded-lg">✅ Free to Register</span>
                        <span className="bg-white/10 text-white text-xs px-3 py-2 rounded-lg">🔒 Secure Data</span>
                        <span className="bg-white/10 text-white text-xs px-3 py-2 rounded-lg">📱 Easy Booking</span>
                    </div>
                </div>
            </div>

            {/* Right */}
            <div className="flex-1 flex flex-col justify-center px-12 bg-white">
                <h3 className="text-2xl font-bold text-gray-800 mb-1">Create a New Account</h3>
                <p className="text-sm text-gray-500 mb-6">Fill in your details to register</p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="text-xs font-medium text-gray-500 mb-1 block">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]"
                            placeholder="Your full name"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-500 mb-1 block">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]"
                            placeholder="email@example.com"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-500 mb-1 block">Phone Number</label>
                        <input
                            type="text"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]"
                            placeholder="08xxxxxxxxxx"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-medium text-gray-500 mb-1 block">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]"
                                placeholder="••••••••"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-500 mb-1 block">Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-[#1A3A5C] text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-[#15304e] transition mt-2"
                    >
                        Register Now
                    </button>
                </form>

                <p className="text-center text-xs text-gray-500 mt-4">
                    Already have an account?{" "}
                    <Link to="/login" className="text-[#1A3A5C] font-semibold">Sign in here</Link>
                </p>
            </div>
        </div>
    );
}