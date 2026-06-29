import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const INITIAL_USERS = [
    { id: 1, name: "Budi Santoso",   email: "budi@email.com",   phone: "0812-3456-7890", role: "Customer", status: "Active",   joined: "2026-01-15", bookings: 5 },
    { id: 2, name: "Siti Rahayu",    email: "siti@email.com",   phone: "0821-9876-5432", role: "Customer", status: "Active",   joined: "2026-02-03", bookings: 3 },
    { id: 3, name: "Ahmad Fauzi",    email: "ahmad@email.com",  phone: "0856-1234-5678", role: "Customer", status: "Active",   joined: "2026-03-10", bookings: 1 },
    { id: 4, name: "Rina Dewi",      email: "rina@email.com",   phone: "0878-8765-4321", role: "Customer", status: "Inactive", joined: "2026-01-28", bookings: 2 },
    { id: 5, name: "Hendra Wijaya",  email: "hendra@email.com", phone: "0813-5555-9999", role: "Customer", status: "Active",   joined: "2026-04-01", bookings: 4 },
    { id: 6, name: "Gede Admin",     email: "admin@driverent.com", phone: "0811-0000-0001", role: "Admin",  status: "Active",   joined: "2025-12-01", bookings: 0 },
    { id: 7, name: "Rudi Staff",     email: "rudi@driverent.com",  phone: "0811-0000-0002", role: "Staff",  status: "Active",   joined: "2026-01-05", bookings: 0 },
    { id: 8, name: "Dewi Operator",  email: "dewi@driverent.com",  phone: "0811-0000-0003", role: "Staff",  status: "Active",   joined: "2026-02-10", bookings: 0 },
];

const ROLE_CONFIG = {
    Admin:    { badge: "bg-purple-100 text-purple-700", dot: "bg-purple-400" },
    Staff:    { badge: "bg-blue-100 text-blue-700",     dot: "bg-blue-400" },
    Customer: { badge: "bg-orange-100 text-orange-700", dot: "bg-orange-400" },
};

const EMPTY_FORM = { name: "", email: "", phone: "", role: "Customer", status: "Active" };

const formatDate = (d) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

const Avatar = ({ name, role }) => {
    const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    const colors = { Admin: "bg-purple-500", Staff: "bg-blue-500", Customer: "bg-orange-400" };
    return (
        <div className={`w-8 h-8 rounded-full ${colors[role]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
            {initials}
        </div>
    );
};

export default function UserAccounts() {
    const [users, setUsers]           = useState(INITIAL_USERS);
    const [search, setSearch]         = useState("");
    const [filterRole, setFilterRole] = useState("All");
    const [modal, setModal]           = useState(null); // null | { mode: "add"|"edit", data }
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [form, setForm]             = useState(EMPTY_FORM);
    const [formError, setFormError]   = useState("");

    const counts = {
        All:      users.length,
        Admin:    users.filter((u) => u.role === "Admin").length,
        Staff:    users.filter((u) => u.role === "Staff").length,
        Customer: users.filter((u) => u.role === "Customer").length,
        Active:   users.filter((u) => u.status === "Active").length,
    };

    const filtered = users.filter((u) => {
        const q = search.toLowerCase();
        const matchSearch =
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.phone.includes(q);
        const matchRole = filterRole === "All" || u.role === filterRole;
        return matchSearch && matchRole;
    });

    const openAdd = () => {
        setForm(EMPTY_FORM);
        setFormError("");
        setModal({ mode: "add" });
    };

    const openEdit = (user) => {
        setForm({ name: user.name, email: user.email, phone: user.phone, role: user.role, status: user.status });
        setFormError("");
        setModal({ mode: "edit", data: user });
    };

    const handleSave = () => {
        if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
            setFormError("All fields are required.");
            return;
        }
        if (modal.mode === "add") {
            const newUser = {
                id: Date.now(),
                ...form,
                joined: new Date().toISOString().slice(0, 10),
                bookings: 0,
            };
            setUsers((prev) => [...prev, newUser]);
        } else {
            setUsers((prev) =>
                prev.map((u) => (u.id === modal.data.id ? { ...u, ...form } : u))
            );
        }
        setModal(null);
    };

    const toggleStatus = (id) => {
        setUsers((prev) =>
            prev.map((u) =>
                u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u
            )
        );
    };

    const handleDelete = () => {
        setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
        setDeleteTarget(null);
    };

    const today = new Date().toLocaleDateString("id-ID", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
    });

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                {/* Top Bar */}
                <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between">
                    <h1 className="text-base font-bold text-gray-800">User Management</h1>
                    <span className="text-xs text-gray-400">{today}</span>
                </div>

                <div className="p-6">
                    {/* Stat Cards */}
                    <div className="grid grid-cols-4 gap-3 mb-5">
                        {[
                            { label: "Total Users",     value: counts.All,      color: "bg-[#1A3A5C]", icon: "👥" },
                            { label: "Customers",       value: counts.Customer, color: "bg-orange-500", icon: "🧑" },
                            { label: "Staff / Admin",   value: counts.Staff + counts.Admin, color: "bg-blue-500", icon: "🛠️" },
                            { label: "Active Accounts", value: counts.Active,   color: "bg-green-500", icon: "✅" },
                        ].map((s) => (
                            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center text-lg`}>
                                    {s.icon}
                                </div>
                                <div>
                                    <div className="text-xl font-bold text-gray-800">{s.value}</div>
                                    <div className="text-xs text-gray-400">{s.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Toolbar */}
                    <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 flex-1">
                            {/* Search */}
                            <div className="relative max-w-xs flex-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">🔍</span>
                                <input
                                    id="user-search"
                                    type="text"
                                    placeholder="Search name, email, or phone..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>

                            {/* Role filter */}
                            <div className="flex gap-1.5">
                                {["All", "Customer", "Staff", "Admin"].map((r) => (
                                    <button
                                        key={r}
                                        id={`filter-${r.toLowerCase()}`}
                                        onClick={() => setFilterRole(r)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                                            filterRole === r
                                                ? "bg-[#1A3A5C] text-white"
                                                : "text-gray-500 hover:bg-gray-100"
                                        }`}
                                    >
                                        {r}
                                        <span className={`ml-1 ${filterRole === r ? "text-white/70" : "text-gray-400"}`}>
                                            {r === "All" ? counts.All : users.filter((u) => u.role === r).length}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            id="btn-add-user"
                            onClick={openAdd}
                            className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition flex items-center gap-1.5"
                        >
                            + Add User
                        </button>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b border-gray-100 bg-gray-50">
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">User</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Contact</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Role</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Joined</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Bookings</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Status</th>
                                    <th className="text-left px-4 py-3 text-gray-400 font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="text-center py-16 text-gray-400">
                                            <div className="text-3xl mb-2">👤</div>
                                            <div>No users found</div>
                                        </td>
                                    </tr>
                                ) : (
                                    filtered.map((u) => {
                                        const rc = ROLE_CONFIG[u.role];
                                        return (
                                            <tr key={u.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors">
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2.5">
                                                        <Avatar name={u.name} role={u.role} />
                                                        <div>
                                                            <div className="font-semibold text-gray-800">{u.name}</div>
                                                            <div className="text-gray-400">{u.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-gray-600">{u.phone}</td>
                                                <td className="px-4 py-3">
                                                    <span className={`flex items-center gap-1.5 px-2 py-1 rounded-full w-fit font-semibold ${rc.badge}`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${rc.dot}`} />
                                                        {u.role}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-gray-500">{formatDate(u.joined)}</td>
                                                <td className="px-4 py-3 text-gray-600 font-semibold">
                                                    {u.bookings > 0 ? u.bookings : <span className="text-gray-300">—</span>}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <button
                                                        id={`toggle-${u.id}`}
                                                        onClick={() => toggleStatus(u.id)}
                                                        className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold transition ${
                                                            u.status === "Active"
                                                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                                                : "bg-red-100 text-red-600 hover:bg-red-200"
                                                        }`}
                                                    >
                                                        <span className={`w-1.5 h-1.5 rounded-full ${u.status === "Active" ? "bg-green-400" : "bg-red-400"}`} />
                                                        {u.status}
                                                    </button>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-1.5">
                                                        <button
                                                            id={`edit-${u.id}`}
                                                            onClick={() => openEdit(u)}
                                                            className="px-2.5 py-1 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 transition"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            id={`delete-${u.id}`}
                                                            onClick={() => setDeleteTarget(u)}
                                                            className="px-2.5 py-1 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* ── Add / Edit Modal ── */}
            {modal && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4"
                    onClick={() => setModal(null)}
                >
                    <div
                        className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-[#1A3A5C] px-6 py-5 flex items-center justify-between">
                            <h2 className="text-white font-bold text-base">
                                {modal.mode === "add" ? "Add New User" : "Edit User"}
                            </h2>
                            <button onClick={() => setModal(null)} className="text-white/50 hover:text-white text-xl leading-none">✕</button>
                        </div>

                        <div className="px-6 py-5 space-y-3">
                            {formError && (
                                <div className="bg-red-50 text-red-600 text-xs font-semibold px-3 py-2 rounded-lg">
                                    ⚠ {formError}
                                </div>
                            )}

                            {[
                                { id: "form-name",  label: "Full Name",     key: "name",  type: "text",  placeholder: "e.g. Budi Santoso" },
                                { id: "form-email", label: "Email Address", key: "email", type: "email", placeholder: "e.g. budi@email.com" },
                                { id: "form-phone", label: "Phone Number",  key: "phone", type: "text",  placeholder: "e.g. 0812-3456-7890" },
                            ].map((f) => (
                                <div key={f.key}>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">{f.label}</label>
                                    <input
                                        id={f.id}
                                        type={f.type}
                                        placeholder={f.placeholder}
                                        value={form[f.key]}
                                        onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                    />
                                </div>
                            ))}

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Role</label>
                                    <select
                                        id="form-role"
                                        value={form.role}
                                        onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                    >
                                        <option>Customer</option>
                                        <option>Staff</option>
                                        <option>Admin</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Status</label>
                                    <select
                                        id="form-status"
                                        value={form.status}
                                        onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                    >
                                        <option>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    onClick={() => setModal(null)}
                                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    id="form-save"
                                    onClick={handleSave}
                                    className="flex-1 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition"
                                >
                                    {modal.mode === "add" ? "Add User" : "Save Changes"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Delete Confirm ── */}
            {deleteTarget && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60] px-4"
                    onClick={() => setDeleteTarget(null)}
                >
                    <div
                        className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="text-4xl mb-3">🗑️</div>
                        <h2 className="text-base font-bold text-gray-800 mb-1">Delete User?</h2>
                        <p className="text-sm text-gray-500 mb-5">
                            <span className="font-semibold text-gray-700">{deleteTarget.name}</span> will be permanently removed.
                            This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <button
                                id="delete-cancel"
                                onClick={() => setDeleteTarget(null)}
                                className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button
                                id="delete-confirm"
                                onClick={handleDelete}
                                className="flex-1 py-2.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
