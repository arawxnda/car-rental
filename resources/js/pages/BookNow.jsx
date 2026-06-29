import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function BookNow() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        fullName: "",
        idNumber: "",
        phone: "",
        email: "",
        address: "",
        startDate: "",
        endDate: "",
        driverOption: "without",
        destination: "",
        notes: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const getDays = () => {
        if (!form.startDate || !form.endDate) return 0;
        const start = new Date(form.startDate);
        const end = new Date(form.endDate);
        const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff : 0;
    };

    const pricePerDay = 350000;
    const driverFee = form.driverOption === "with" ? 150000 : 0;
    const days = getDays();
    const subtotal = pricePerDay * days;
    const total = subtotal + driverFee * days;

    const formatRp = (val) => `Rp ${val.toLocaleString("id-ID")}`;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (days === 0) {
            alert("Please select the start and return dates first.");
            return;
        }
        navigate("/payment");
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-3 gap-6">
                {/* Left Form */}
                <div className="col-span-2 flex flex-col gap-5">
                    {/* Personal Info */}
                    <div className="bg-white rounded-xl border border-gray-100 p-5">
                        <h2 className="text-sm font-bold text-gray-800 mb-4 pb-3 border-b border-gray-100">Personal Information</h2>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Full Name</label>
                                <input name="fullName" value={form.fullName} onChange={handleChange} type="text" placeholder="Your full name" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]" />
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">ID Card Number</label>
                                <input name="idNumber" value={form.idNumber} onChange={handleChange} type="text" placeholder="16-digit ID number" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Phone Number</label>
                                <input name="phone" value={form.phone} onChange={handleChange} type="text" placeholder="08xxxxxxxxxx" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]" />
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Email</label>
                                <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="email@example.com" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]" />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-500 mb-1 block">Full Address</label>
                            <textarea name="address" value={form.address} onChange={handleChange} placeholder="Your full address" rows={2} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C] resize-none" />
                        </div>
                    </div>

                    {/* Rental Details */}
                    <div className="bg-white rounded-xl border border-gray-100 p-5">
                        <h2 className="text-sm font-bold text-gray-800 mb-4 pb-3 border-b border-gray-100">Rental Details</h2>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Start Date</label>
                                <input name="startDate" value={form.startDate} onChange={handleChange} type="date" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]" />
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Return Date</label>
                                <input name="endDate" value={form.endDate} onChange={handleChange} type="date" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Driver Option</label>
                                <select name="driverOption" value={form.driverOption} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]">
                                    <option value="without">Without Driver (Self Drive)</option>
                                    <option value="with">With Driver (+Rp 150,000/day)</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Destination / City</label>
                                <input name="destination" value={form.destination} onChange={handleChange} type="text" placeholder="e.g. Bandung - Jakarta" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C]" />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-500 mb-1 block">Additional Notes</label>
                            <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Special requests, conditions, etc." rows={2} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1A3A5C] resize-none" />
                        </div>
                    </div>

                    {/* Documents */}
                    <div className="bg-white rounded-xl border border-gray-100 p-5">
                        <h2 className="text-sm font-bold text-gray-800 mb-4 pb-3 border-b border-gray-100">Supporting Documents</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">ID Card Photo</label>
                                <div className="border border-dashed border-gray-200 rounded-lg p-5 text-center text-xs text-gray-400 cursor-pointer hover:border-[#1A3A5C] hover:text-[#1A3A5C] transition">
                                    📎 Upload ID Card
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 mb-1 block">Driver's License Photo</label>
                                <div className="border border-dashed border-gray-200 rounded-lg p-5 text-center text-xs text-gray-400 cursor-pointer hover:border-[#1A3A5C] hover:text-[#1A3A5C] transition">
                                    📎 Upload Driver's License
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Summary */}
                <div>
                    <div className="bg-white rounded-xl border border-gray-100 p-5 sticky top-6">
                        <h2 className="text-sm font-bold text-gray-800 mb-4">Order Summary</h2>
                        <div className="bg-gray-50 rounded-lg p-3 flex gap-3 items-center mb-4">
                            <div className="text-4xl">🚗</div>
                            <div>
                                <div className="font-bold text-sm text-gray-800">Toyota Avanza</div>
                                <div className="text-xs text-gray-400">2023 · MPV · 7 Seats</div>
                                <div className="text-xs text-gray-400">Plate: B 1234 AB</div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1.5 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Start Date</span>
                                <span className="font-medium">{form.startDate || "-"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Return Date</span>
                                <span className="font-medium">{form.endDate || "-"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Duration</span>
                                <span className="font-medium">{days} day{days !== 1 ? "s" : ""}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Price/Day</span>
                                <span>{formatRp(pricePerDay)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Subtotal</span>
                                <span>{formatRp(subtotal)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Driver Fee</span>
                                <span>{formatRp(driverFee * days)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-sm pt-2.5 mt-1.5 border-t border-gray-100">
                                <span>Total Payment</span>
                                <span className="text-[#1A3A5C]">{formatRp(total)}</span>
                            </div>
                        </div>
                        <button
                            onClick={handleSubmit}
                            className="w-full bg-[#1A3A5C] text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-[#15304e] transition mt-4"
                        >
                            Confirm Booking
                        </button>
                        <button
                            onClick={() => navigate("/vehicles")}
                            className="w-full border border-gray-200 text-gray-600 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition mt-2"
                        >
                            Back
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}