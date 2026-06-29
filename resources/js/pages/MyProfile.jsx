import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const TABS = ["Personal Info", "Change Password", "Account Activity"];

const ACTIVITY = [
    { id: "BK-20260002", vehicle: "Mitsubishi Xpander", date: "20 Apr 2026", action: "Booking Active",   color: "bg-green-100 text-green-700" },
    { id: "BK-20260001", vehicle: "Toyota Avanza",      date: "10 Apr 2026", action: "Booking Completed", color: "bg-blue-100 text-blue-700" },
    { id: "BK-20260003", vehicle: "Honda CR-V",         date: "22 Apr 2026", action: "Booking Pending",   color: "bg-yellow-100 text-yellow-700" },
    { id: "BK-20260004", vehicle: "Honda Brio",         date: "05 Mar 2026", action: "Booking Cancelled", color: "bg-red-100 text-red-600" },
];

export default function MyProfile() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("Personal Info");

    // ── Personal Info state
    const [profile, setProfile] = useState({
        name: "Budi Santoso",
        email: "budi@email.com",
        phone: "0812-3456-7890",
        address: "Jl. Kebon Jeruk No. 45, Jakarta Barat",
        dob: "1995-08-21",
        gender: "Male",
        idNumber: "3174012108950001",
    });
    const [editMode, setEditMode] = useState(false);
    const [editForm, setEditForm] = useState({ ...profile });
    const [saveSuccess, setSaveSuccess] = useState(false);

    // ── Password state
    const [pwForm, setPwForm] = useState({ current: "", newPw: "", confirm: "" });
    const [pwError, setPwError] = useState("");
    const [pwSuccess, setPwSuccess] = useState(false);
    const [showPw, setShowPw] = useState({ current: false, newPw: false, confirm: false });

    const initials = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

    const handleSaveProfile = () => {
        if (!editForm.name.trim() || !editForm.email.trim() || !editForm.phone.trim()) return;
        setProfile({ ...editForm });
        setEditMode(false);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
    };

    const handleChangePassword = () => {
        setPwError("");
        if (!pwForm.current || !pwForm.newPw || !pwForm.confirm) {
            setPwError("All fields are required.");
            return;
        }
        if (pwForm.newPw.length < 8) {
            setPwError("New password must be at least 8 characters.");
            return;
        }
        if (pwForm.newPw !== pwForm.confirm) {
            setPwError("New password and confirmation do not match.");
            return;
        }
        setPwForm({ current: "", newPw: "", confirm: "" });
        setPwSuccess(true);
        setTimeout(() => setPwSuccess(false), 3000);
    };

    const PwInput = ({ id, label, field }) => (
        <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">{label}</label>
            <div className="relative">
                <input
                    id={id}
                    type={showPw[field] ? "text" : "password"}
                    value={pwForm[field]}
                    onChange={(e) => setPwForm((p) => ({ ...p, [field]: e.target.value }))}
                    className="w-full px-3 py-2.5 pr-10 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="••••••••"
                />
                <button
                    type="button"
                    onClick={() => setShowPw((p) => ({ ...p, [field]: !p[field] }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm"
                >
                    {showPw[field] ? "🙈" : "👁️"}
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero */}
            <div className="bg-[#1A3A5C] px-6 pt-8 pb-16">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-white text-2xl font-bold mb-1">My Profile</h1>
                    <p className="text-white/60 text-sm">Manage your personal information and account settings</p>
                </div>
            </div>

            {/* Profile Card — overlaps hero */}
            <div className="max-w-3xl mx-auto px-6 -mt-8">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-5 mb-5">
                    {/* Avatar */}
                    <div className="relative flex-shrink-0">
                        <div className="w-16 h-16 rounded-2xl bg-[#1A3A5C] flex items-center justify-center text-white text-2xl font-bold">
                            {initials}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <h2 className="text-gray-800 font-bold text-lg leading-tight">{profile.name}</h2>
                        <p className="text-gray-400 text-sm">{profile.email}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{profile.phone}</p>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-5 text-center border-l border-gray-100 pl-5">
                        {[
                            { label: "Bookings", value: "4" },
                            { label: "Completed", value: "1" },
                            { label: "Active", value: "1" },
                        ].map((s) => (
                            <div key={s.label}>
                                <div className="text-xl font-bold text-[#1A3A5C]">{s.value}</div>
                                <div className="text-xs text-gray-400">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 bg-white rounded-xl border border-gray-100 p-1 mb-5">
                    {TABS.map((t) => (
                        <button
                            key={t}
                            id={`tab-${t.toLowerCase().replace(/ /g, "-")}`}
                            onClick={() => setActiveTab(t)}
                            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition ${
                                activeTab === t
                                    ? "bg-[#1A3A5C] text-white shadow-sm"
                                    : "text-gray-500 hover:bg-gray-50"
                            }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                {/* ── TAB: Personal Info ── */}
                {activeTab === "Personal Info" && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-sm font-bold text-gray-800">Personal Information</h3>
                            {!editMode ? (
                                <button
                                    id="btn-edit-profile"
                                    onClick={() => { setEditForm({ ...profile }); setEditMode(true); }}
                                    className="text-xs font-semibold text-orange-500 border border-orange-200 hover:bg-orange-50 px-3 py-1.5 rounded-lg transition"
                                >
                                    ✏️ Edit Profile
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setEditMode(false)}
                                        className="text-xs font-semibold text-gray-500 border border-gray-200 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        id="btn-save-profile"
                                        onClick={handleSaveProfile}
                                        className="text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-lg transition"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            )}
                        </div>

                        {saveSuccess && (
                            <div className="bg-green-50 text-green-700 text-xs font-semibold px-4 py-2.5 rounded-lg mb-4 flex items-center gap-2">
                                ✅ Profile updated successfully!
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: "Full Name",    key: "name",     type: "text" },
                                { label: "Email Address",key: "email",    type: "email" },
                                { label: "Phone Number", key: "phone",    type: "text" },
                                { label: "Date of Birth",key: "dob",      type: "date" },
                                { label: "Gender",       key: "gender",   type: "select", options: ["Male", "Female"] },
                                { label: "KTP / ID Number", key: "idNumber", type: "text" },
                            ].map((f) => (
                                <div key={f.key}>
                                    <label className="text-xs font-semibold text-gray-400 mb-1 block">{f.label}</label>
                                    {!editMode ? (
                                        <div className="text-sm font-semibold text-gray-700 bg-gray-50 px-3 py-2.5 rounded-lg">
                                            {f.key === "dob"
                                                ? new Date(profile[f.key]).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
                                                : profile[f.key]}
                                        </div>
                                    ) : f.type === "select" ? (
                                        <select
                                            id={`field-${f.key}`}
                                            value={editForm[f.key]}
                                            onChange={(e) => setEditForm((p) => ({ ...p, [f.key]: e.target.value }))}
                                            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                        >
                                            {f.options.map((o) => <option key={o}>{o}</option>)}
                                        </select>
                                    ) : (
                                        <input
                                            id={`field-${f.key}`}
                                            type={f.type}
                                            value={editForm[f.key]}
                                            onChange={(e) => setEditForm((p) => ({ ...p, [f.key]: e.target.value }))}
                                            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                        />
                                    )}
                                </div>
                            ))}

                            {/* Address — full width */}
                            <div className="col-span-2">
                                <label className="text-xs font-semibold text-gray-400 mb-1 block">Address</label>
                                {!editMode ? (
                                    <div className="text-sm font-semibold text-gray-700 bg-gray-50 px-3 py-2.5 rounded-lg">
                                        {profile.address}
                                    </div>
                                ) : (
                                    <textarea
                                        id="field-address"
                                        value={editForm.address}
                                        onChange={(e) => setEditForm((p) => ({ ...p, address: e.target.value }))}
                                        rows={2}
                                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── TAB: Change Password ── */}
                {activeTab === "Change Password" && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                        <h3 className="text-sm font-bold text-gray-800 mb-5">Change Password</h3>

                        {pwError && (
                            <div className="bg-red-50 text-red-600 text-xs font-semibold px-4 py-2.5 rounded-lg mb-4">
                                ⚠ {pwError}
                            </div>
                        )}
                        {pwSuccess && (
                            <div className="bg-green-50 text-green-700 text-xs font-semibold px-4 py-2.5 rounded-lg mb-4">
                                ✅ Password changed successfully!
                            </div>
                        )}

                        <div className="space-y-4 max-w-sm">
                            <PwInput id="pw-current" label="Current Password"  field="current" />
                            <PwInput id="pw-new"     label="New Password"      field="newPw" />
                            <PwInput id="pw-confirm" label="Confirm New Password" field="confirm" />

                            {/* Strength hint */}
                            {pwForm.newPw && (
                                <div className="space-y-1">
                                    <div className="text-xs text-gray-400 font-medium">Password strength</div>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4].map((lvl) => {
                                            const len = pwForm.newPw.length;
                                            const strength = len < 6 ? 1 : len < 8 ? 2 : len < 12 ? 3 : 4;
                                            const colors = ["", "bg-red-400", "bg-yellow-400", "bg-blue-400", "bg-green-400"];
                                            return (
                                                <div
                                                    key={lvl}
                                                    className={`flex-1 h-1 rounded-full ${lvl <= strength ? colors[strength] : "bg-gray-100"}`}
                                                />
                                            );
                                        })}
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        {pwForm.newPw.length < 6 ? "Too short" : pwForm.newPw.length < 8 ? "Weak" : pwForm.newPw.length < 12 ? "Good" : "Strong"}
                                    </div>
                                </div>
                            )}

                            <button
                                id="btn-change-password"
                                onClick={handleChangePassword}
                                className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-lg transition"
                            >
                                Update Password
                            </button>
                        </div>
                    </div>
                )}

                {/* ── TAB: Account Activity ── */}
                {activeTab === "Account Activity" && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-sm font-bold text-gray-800">Recent Activity</h3>
                            <button
                                onClick={() => navigate("/my-bookings")}
                                className="text-xs text-orange-500 font-semibold hover:underline"
                            >
                                View all bookings →
                            </button>
                        </div>

                        <div className="space-y-3">
                            {ACTIVITY.map((a) => (
                                <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition">
                                    <div className="w-9 h-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-lg shadow-sm flex-shrink-0">
                                        🚗
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-semibold text-gray-700 truncate">{a.vehicle}</div>
                                        <div className="text-xs text-gray-400 font-mono">{a.id} · {a.date}</div>
                                    </div>
                                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${a.color}`}>
                                        {a.action}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Danger Zone */}
                        <div className="mt-8 border-t border-gray-100 pt-5">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Danger Zone</h4>
                            <div className="flex items-center justify-between p-4 border border-red-100 rounded-xl bg-red-50">
                                <div>
                                    <div className="text-sm font-semibold text-red-700">Delete Account</div>
                                    <div className="text-xs text-red-400 mt-0.5">
                                        Permanently remove your account and all associated data.
                                    </div>
                                </div>
                                <button
                                    id="btn-delete-account"
                                    className="text-xs font-bold text-red-600 border border-red-300 hover:bg-red-100 px-3 py-2 rounded-lg transition flex-shrink-0 ml-4"
                                >
                                    Delete Account
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Footer */}
                <div className="py-6 text-center text-xs text-gray-400">
                    © 2026 DriveRent Management System. All rights reserved.
                </div>
            </div>
        </div>
    );
}
