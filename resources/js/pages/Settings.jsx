import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

// ── Reusable Toggle Switch
const Toggle = ({ id, checked, onChange }) => (
    <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-5 rounded-full transition-colors flex-shrink-0 ${checked ? "bg-orange-500" : "bg-gray-200"}`}
    >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0"}`} />
    </button>
);

// ── Reusable Section Card
const Section = ({ title, desc, children }) => (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-bold text-gray-800">{title}</h2>
            {desc && <p className="text-xs text-gray-400 mt-0.5">{desc}</p>}
        </div>
        <div className="px-5 py-4 space-y-4">{children}</div>
    </div>
);

// ── Field Row
const FieldRow = ({ label, desc, children }) => (
    <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
            <div className="text-sm font-medium text-gray-700">{label}</div>
            {desc && <div className="text-xs text-gray-400 mt-0.5">{desc}</div>}
        </div>
        <div className="flex-shrink-0">{children}</div>
    </div>
);

const TABS = [
    { key: "business",      label: "Business",      icon: "🏢" },
    { key: "notifications", label: "Notifications", icon: "🔔" },
    { key: "booking",       label: "Booking",       icon: "📋" },
    { key: "security",      label: "Security",      icon: "🔒" },
    { key: "appearance",    label: "Appearance",    icon: "🎨" },
];

export default function Settings() {
    const [activeTab, setActiveTab] = useState("business");
    const [saveFlash, setSaveFlash] = useState(false);

    // ── Business Info
    const [business, setBusiness] = useState({
        name: "DriveRent Indonesia",
        tagline: "Trusted vehicle rental",
        email: "hello@driverent.com",
        phone: "021-1234-5678",
        whatsapp: "0811-0000-9999",
        address: "Jl. Sudirman No.12, Jakarta Pusat, 10220",
        website: "https://driverent.com",
        npwp: "12.345.678.9-012.345",
        bankName: "BCA",
        bankAccount: "1234567890",
        bankHolder: "PT DriveRent Indonesia",
    });

    // ── Notifications
    const [notif, setNotif] = useState({
        emailNewBooking:    true,
        emailPayment:       true,
        emailReturn:        true,
        emailCancellation:  true,
        whatsappCustomer:   false,
        whatsappInternal:   true,
        dailyReport:        false,
        weeklyReport:       true,
    });

    // ── Booking Rules
    const [booking, setBooking] = useState({
        minBookingDays:     1,
        maxBookingDays:     30,
        minAdvanceHours:    24,
        autoConfirm:        false,
        requireDeposit:     true,
        allowCancellation:  true,
        cancellationHours:  24,
        maxActiveBookings:  3,
        requireIdUpload:    true,
    });

    // ── Security
    const [security, setSecurity] = useState({
        twoFactor:          false,
        sessionTimeout:     "60",
        passwordExpiry:     "90",
        loginAttempts:      "5",
        ipWhitelist:        false,
        auditLog:           true,
    });

    // ── Appearance
    const [appearance, setAppearance] = useState({
        primaryColor:   "#1A3A5C",
        accentColor:    "#F97316",
        companyInitials:"DR",
        dateFormat:     "DD/MM/YYYY",
        currency:       "IDR",
        language:       "en",
        timezone:       "Asia/Jakarta",
        showFooter:     true,
    });

    const flash = () => { setSaveFlash(true); setTimeout(() => setSaveFlash(false), 2500); };

    const today = new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    const inputCls = "w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400";
    const selectCls = inputCls;

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <div className="flex-1 flex flex-col">
                {/* Top Bar */}
                <div className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between">
                    <div>
                        <h1 className="text-base font-bold text-gray-800">Settings</h1>
                        <p className="text-xs text-gray-400">DriveRent System Configuration</p>
                    </div>
                    <div className="flex items-center gap-3">
                        {saveFlash && (
                            <span className="text-xs text-green-600 font-semibold bg-green-50 px-3 py-1.5 rounded-lg animate-pulse">
                                ✅ Changes saved
                            </span>
                        )}
                        <span className="text-xs text-gray-400">{today}</span>
                    </div>
                </div>

                <div className="flex flex-1 gap-0">
                    {/* ── Left Tab Nav ── */}
                    <div className="w-48 bg-white border-r border-gray-100 py-4 flex-shrink-0">
                        {TABS.map((t) => (
                            <button
                                key={t.key}
                                id={`tab-${t.key}`}
                                onClick={() => setActiveTab(t.key)}
                                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition text-left ${
                                    activeTab === t.key
                                        ? "bg-orange-50 text-orange-600 font-semibold border-r-2 border-orange-500"
                                        : "text-gray-500 hover:bg-gray-50"
                                }`}
                            >
                                <span>{t.icon}</span>{t.label}
                            </button>
                        ))}
                    </div>

                    {/* ── Right Content ── */}
                    <div className="flex-1 p-6 space-y-5 overflow-y-auto">

                        {/* ══ BUSINESS ══ */}
                        {activeTab === "business" && (
                            <>
                                <Section title="Company Information" desc="Business profile displayed in the system and documents">
                                    <div className="grid grid-cols-2 gap-3">
                                        {[
                                            ["name",    "Company Name",      "text"],
                                            ["tagline", "Tagline",           "text"],
                                            ["email",   "Business Email",    "email"],
                                            ["phone",   "Office Phone",      "tel"],
                                            ["whatsapp","WhatsApp",          "tel"],
                                            ["website", "Website",           "url"],
                                            ["npwp",    "Tax ID (NPWP)",     "text"],
                                        ].map(([key, label, type]) => (
                                            <div key={key} className={key === "address" ? "col-span-2" : ""}>
                                                <label className="text-xs font-semibold text-gray-500 mb-1 block">{label}</label>
                                                <input id={`biz-${key}`} type={type} value={business[key]}
                                                    onChange={(e) => setBusiness((p) => ({ ...p, [key]: e.target.value }))}
                                                    className={inputCls} />
                                            </div>
                                        ))}
                                        <div className="col-span-2">
                                            <label className="text-xs font-semibold text-gray-500 mb-1 block">Full Address</label>
                                            <textarea id="biz-address" value={business.address} rows={2}
                                                onChange={(e) => setBusiness((p) => ({ ...p, address: e.target.value }))}
                                                className={`${inputCls} resize-none`} />
                                        </div>
                                    </div>
                                </Section>

                                <Section title="Bank Account" desc="Account for customer payments">
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            ["bankName",    "Bank Name",           "text", "e.g. BCA"],
                                            ["bankAccount", "Account Number",      "text", "e.g. 1234567890"],
                                            ["bankHolder",  "Account Holder",      "text", "e.g. PT DriveRent"],
                                        ].map(([key, label, type, placeholder]) => (
                                            <div key={key}>
                                                <label className="text-xs font-semibold text-gray-500 mb-1 block">{label}</label>
                                                <input id={`biz-${key}`} type={type} placeholder={placeholder}
                                                    value={business[key]}
                                                    onChange={(e) => setBusiness((p) => ({ ...p, [key]: e.target.value }))}
                                                    className={inputCls} />
                                            </div>
                                        ))}
                                    </div>
                                </Section>

                                <div className="flex justify-end">
                                    <button id="save-business" onClick={flash}
                                        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition">
                                        Save Changes
                                    </button>
                                </div>
                            </>
                        )}

                        {/* ══ NOTIFICATIONS ══ */}
                        {activeTab === "notifications" && (
                            <>
                                <Section title="Email Notifications" desc="Send automatic emails to admin when the following events occur">
                                    {[
                                        ["emailNewBooking",   "New Booking",          "Admin receives notification on new bookings"],
                                        ["emailPayment",      "Incoming Payment",     "Notification when a customer makes a payment"],
                                        ["emailReturn",       "Vehicle Return",       "Notification when a vehicle is returned"],
                                        ["emailCancellation", "Booking Cancellation", "Notification when a booking is cancelled"],
                                    ].map(([key, label, desc]) => (
                                        <FieldRow key={key} label={label} desc={desc}>
                                            <Toggle id={`notif-${key}`} checked={notif[key]} onChange={(v) => setNotif((p) => ({ ...p, [key]: v }))} />
                                        </FieldRow>
                                    ))}
                                </Section>

                                <Section title="WhatsApp Notifications" desc="Automated messages via WhatsApp">
                                    {[
                                        ["whatsappCustomer", "Customer Confirmation",       "Send booking confirmation to customer"],
                                        ["whatsappInternal", "Internal Staff Notification", "Send notification to staff WhatsApp group"],
                                    ].map(([key, label, desc]) => (
                                        <FieldRow key={key} label={label} desc={desc}>
                                            <Toggle id={`notif-${key}`} checked={notif[key]} onChange={(v) => setNotif((p) => ({ ...p, [key]: v }))} />
                                        </FieldRow>
                                    ))}
                                </Section>

                                <Section title="Automated Reports" desc="Send performance summaries periodically">
                                    {[
                                        ["dailyReport",  "Daily Report",  "Daily recap sent every 08:00 AM"],
                                        ["weeklyReport", "Weekly Report", "Weekly recap sent every Monday"],
                                    ].map(([key, label, desc]) => (
                                        <FieldRow key={key} label={label} desc={desc}>
                                            <Toggle id={`notif-${key}`} checked={notif[key]} onChange={(v) => setNotif((p) => ({ ...p, [key]: v }))} />
                                        </FieldRow>
                                    ))}
                                </Section>

                                <div className="flex justify-end">
                                    <button id="save-notifications" onClick={flash}
                                        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition">
                                        Save Changes
                                    </button>
                                </div>
                            </>
                        )}

                        {/* ══ BOOKING RULES ══ */}
                        {activeTab === "booking" && (
                            <>
                                <Section title="Booking Rules" desc="Configure booking limits and policies">
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            ["minBookingDays",   "Min. Rental Days",             "days",  1, 365],
                                            ["maxBookingDays",   "Max. Rental Days",             "days",  1, 365],
                                            ["minAdvanceHours",  "Min. Advance Booking",         "hours", 1, 168],
                                            ["cancellationHours","Cancellation Limit",           "hours", 1, 168],
                                            ["maxActiveBookings","Max Active Bookings/Customer", "",      1, 20],
                                        ].map(([key, label, unit, min, max]) => (
                                            <div key={key}>
                                                <label className="text-xs font-semibold text-gray-500 mb-1 block">
                                                    {label} {unit && <span className="font-normal text-gray-400">({unit})</span>}
                                                </label>
                                                <input id={`booking-${key}`} type="number" min={min} max={max}
                                                    value={booking[key]}
                                                    onChange={(e) => setBooking((p) => ({ ...p, [key]: +e.target.value }))}
                                                    className={inputCls} />
                                            </div>
                                        ))}
                                    </div>
                                </Section>

                                <Section title="Additional Policies">
                                    {[
                                        ["autoConfirm",     "Auto-Confirm Booking", "Bookings confirmed without manual review"],
                                        ["requireDeposit",  "Require Deposit",      "Customers must pay deposit on booking"],
                                        ["allowCancellation","Allow Cancellation",  "Customers can cancel within the time limit"],
                                        ["requireIdUpload", "Require ID Upload",    "Customers must upload ID during booking"],
                                    ].map(([key, label, desc]) => (
                                        <FieldRow key={key} label={label} desc={desc}>
                                            <Toggle id={`booking-${key}`} checked={booking[key]} onChange={(v) => setBooking((p) => ({ ...p, [key]: v }))} />
                                        </FieldRow>
                                    ))}
                                </Section>

                                <div className="flex justify-end">
                                    <button id="save-booking" onClick={flash}
                                        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition">
                                        Save Changes
                                    </button>
                                </div>
                            </>
                        )}

                        {/* ══ SECURITY ══ */}
                        {activeTab === "security" && (
                            <>
                                <Section title="Authentication & Sessions" desc="System access security">
                                    <FieldRow label="Two-Factor Authentication" desc="Require 2FA for all admin & staff accounts">
                                        <Toggle id="sec-2fa" checked={security.twoFactor} onChange={(v) => setSecurity((p) => ({ ...p, twoFactor: v }))} />
                                    </FieldRow>

                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            ["sessionTimeout", "Session Timeout (mins)", ["15","30","60","120","480"]],
                                            ["passwordExpiry", "Password Expiry (days)", ["30","60","90","180","never"]],
                                            ["loginAttempts",  "Max Login Attempts",     ["3","5","10"]],
                                        ].map(([key, label, opts]) => (
                                            <div key={key}>
                                                <label className="text-xs font-semibold text-gray-500 mb-1 block">{label}</label>
                                                <select id={`sec-${key}`} value={security[key]}
                                                    onChange={(e) => setSecurity((p) => ({ ...p, [key]: e.target.value }))}
                                                    className={selectCls}>
                                                    {opts.map((o) => <option key={o} value={o}>{o}</option>)}
                                                </select>
                                            </div>
                                        ))}
                                    </div>

                                    <FieldRow label="IP Whitelist" desc="Restrict access to registered IPs only">
                                        <Toggle id="sec-ip" checked={security.ipWhitelist} onChange={(v) => setSecurity((p) => ({ ...p, ipWhitelist: v }))} />
                                    </FieldRow>
                                    <FieldRow label="Audit Log" desc="Log all important system activities">
                                        <Toggle id="sec-audit" checked={security.auditLog} onChange={(v) => setSecurity((p) => ({ ...p, auditLog: v }))} />
                                    </FieldRow>
                                </Section>

                                <Section title="Danger Zone" desc="Actions cannot be undone">
                                    <div className="space-y-3">
                                        {[
                                            { id: "reset-sessions", label: "End All Active Sessions", desc: "Log out all currently logged-in users", color: "border-yellow-200 bg-yellow-50 text-yellow-700 hover:bg-yellow-100" },
                                            { id: "clear-cache",    label: "Clear System Cache",      desc: "Clear all cache data, system will temporarily run slower", color: "border-orange-200 bg-orange-50 text-orange-600 hover:bg-orange-100" },
                                            { id: "factory-reset",  label: "Factory Reset",           desc: "All configurations will be restored to default", color: "border-red-200 bg-red-50 text-red-600 hover:bg-red-100" },
                                        ].map((action) => (
                                            <div key={action.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl">
                                                <div>
                                                    <div className="text-sm font-semibold text-gray-700">{action.label}</div>
                                                    <div className="text-xs text-gray-400 mt-0.5">{action.desc}</div>
                                                </div>
                                                <button id={action.id}
                                                    className={`text-xs font-bold px-3 py-2 rounded-lg border transition ml-4 flex-shrink-0 ${action.color}`}>
                                                    Execute
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </Section>

                                <div className="flex justify-end">
                                    <button id="save-security" onClick={flash}
                                        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition">
                                        Save Changes
                                    </button>
                                </div>
                            </>
                        )}

                        {/* ══ APPEARANCE ══ */}
                        {activeTab === "appearance" && (
                            <>
                                <Section title="Visual Identity" desc="Brand colors and appearance">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-gray-500 mb-1 block">Primary Color</label>
                                            <div className="flex items-center gap-2">
                                                <input id="color-primary" type="color" value={appearance.primaryColor}
                                                    onChange={(e) => setAppearance((p) => ({ ...p, primaryColor: e.target.value }))}
                                                    className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5" />
                                                <input type="text" value={appearance.primaryColor}
                                                    onChange={(e) => setAppearance((p) => ({ ...p, primaryColor: e.target.value }))}
                                                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 font-mono" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-gray-500 mb-1 block">Accent Color</label>
                                            <div className="flex items-center gap-2">
                                                <input id="color-accent" type="color" value={appearance.accentColor}
                                                    onChange={(e) => setAppearance((p) => ({ ...p, accentColor: e.target.value }))}
                                                    className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5" />
                                                <input type="text" value={appearance.accentColor}
                                                    onChange={(e) => setAppearance((p) => ({ ...p, accentColor: e.target.value }))}
                                                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 font-mono" />
                                            </div>
                                        </div>
                                        <div className="col-span-2">
                                            <label className="text-xs font-semibold text-gray-500 mb-2 block">Preview</label>
                                            <div className="rounded-xl overflow-hidden border border-gray-100 flex">
                                                <div style={{ backgroundColor: appearance.primaryColor }} className="w-40 p-3 flex-shrink-0">
                                                    <div className="text-white font-bold text-sm">DriveRent</div>
                                                    <div className="text-white/50 text-xs mt-0.5">Management System</div>
                                                    <div className="mt-3 space-y-1">
                                                        {["Dashboard","Fleet","Bookings"].map((m) => (
                                                            <div key={m} className="text-white/70 text-xs px-2 py-1 rounded">{m}</div>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="flex-1 bg-gray-50 p-3">
                                                    <div className="text-xs text-gray-400 mb-2">Accent button example</div>
                                                    <button style={{ backgroundColor: appearance.accentColor }} className="text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                                                        Book Now
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Section>

                                <Section title="Regional & Format Preferences">
                                    <div className="grid grid-cols-2 gap-3">
                                        {[
                                            { key: "dateFormat", label: "Date Format",     opts: ["DD/MM/YYYY","MM/DD/YYYY","YYYY-MM-DD"] },
                                            { key: "currency",   label: "Currency",        opts: ["IDR","USD","SGD"] },
                                            { key: "language",   label: "System Language", opts: [["en","English"],["id","Indonesia"]] },
                                            { key: "timezone",   label: "Timezone",        opts: ["Asia/Jakarta","Asia/Makassar","Asia/Jayapura"] },
                                        ].map(({ key, label, opts }) => (
                                            <div key={key}>
                                                <label className="text-xs font-semibold text-gray-500 mb-1 block">{label}</label>
                                                <select id={`appear-${key}`} value={appearance[key]}
                                                    onChange={(e) => setAppearance((p) => ({ ...p, [key]: e.target.value }))}
                                                    className={selectCls}>
                                                    {opts.map((o) => Array.isArray(o)
                                                        ? <option key={o[0]} value={o[0]}>{o[1]}</option>
                                                        : <option key={o}>{o}</option>
                                                    )}
                                                </select>
                                            </div>
                                        ))}
                                    </div>

                                    <FieldRow label="Show Footer" desc="Display copyright footer on all pages">
                                        <Toggle id="appear-footer" checked={appearance.showFooter} onChange={(v) => setAppearance((p) => ({ ...p, showFooter: v }))} />
                                    </FieldRow>
                                </Section>

                                <div className="flex justify-end">
                                    <button id="save-appearance" onClick={flash}
                                        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition">
                                        Save Changes
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
