import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const BOOKING = {
    id: "BK-20260003",
    vehicle: "Honda CR-V",
    type: "SUV",
    plate: "D 5678 CD",
    startDate: "2026-05-01",
    endDate: "2026-05-03",
    days: 2,
    pricePerDay: 600000,
    subtotal: 1200000,
    driverFee: 0,
    insurance: 50000,
    total: 1250000,
    pickupLocation: "Head Office – Jl. Sudirman No.12",
    driver: "Self Drive",
    deadline: "2026-04-24 23:59",
};

const BANK_ACCOUNTS = [
    { bank: "BCA",     account: "1234567890", holder: "PT DriveRent Indonesia", logo: "🏦" },
    { bank: "Mandiri", account: "9876543210", holder: "PT DriveRent Indonesia", logo: "🏦" },
    { bank: "BNI",     account: "1122334455", holder: "PT DriveRent Indonesia", logo: "🏦" },
    { bank: "BRI",     account: "5544332211", holder: "PT DriveRent Indonesia", logo: "🏦" },
];

const PAYMENT_METHODS = [
    { id: "transfer", label: "Bank Transfer",   icon: "🏦", desc: "Manual transfer to our account" },
    { id: "ewallet",  label: "E-Wallet",        icon: "📱", desc: "GoPay, OVO, Dana, ShopeePay" },
    { id: "card",     label: "Credit/Debit Card", icon: "💳", desc: "Visa, Mastercard, JCB" },
];

const EWALLET_OPTIONS = [
    { id: "gopay",     label: "GoPay",      color: "bg-green-50 border-green-200",  active: true },
    { id: "ovo",       label: "OVO",        color: "bg-purple-50 border-purple-200", active: true },
    { id: "dana",      label: "Dana",       color: "bg-blue-50 border-blue-200",    active: true },
    { id: "shopeepay", label: "ShopeePay", color: "bg-orange-50 border-orange-200", active: true },
];

const formatRp = (v) => `Rp ${v.toLocaleString("id-ID")}`;
const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });

export default function Payment() {
    const navigate = useNavigate();

    const [method, setMethod]         = useState("transfer");
    const [selectedBank, setBank]     = useState(0);
    const [selectedWallet, setWallet] = useState("gopay");
    const [proofFile, setProofFile]   = useState(null);
    const [proofPreview, setProof]    = useState(null);
    const [cardForm, setCardForm]     = useState({ number: "", name: "", expiry: "", cvv: "" });
    const [step, setStep]             = useState("pay"); // "pay" | "success"
    const [agree, setAgree]           = useState(false);
    const [error, setError]           = useState("");
    const [copied, setCopied]         = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setProofFile(file);
        setProof(URL.createObjectURL(file));
    };

    const copyAccount = (num) => {
        navigator.clipboard.writeText(num).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = () => {
        setError("");
        if (!agree) { setError("Please agree to the terms & conditions before continuing."); return; }
        if (method === "transfer" && !proofFile) { setError("Please upload the transfer proof first."); return; }
        if (method === "card") {
            if (!cardForm.number || !cardForm.name || !cardForm.expiry || !cardForm.cvv) {
                setError("Please complete all card information."); return;
            }
        }
        setStep("success");
    };

    // ── SUCCESS STATE ──
    if (step === "success") {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="max-w-md mx-auto px-6 py-20 text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                        ✅
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h2>
                    <p className="text-gray-500 text-sm mb-1">
                        Booking <span className="font-semibold text-gray-700">{BOOKING.id}</span> has been confirmed.
                    </p>
                    <p className="text-gray-400 text-xs mb-8">
                        Our team will contact you for further confirmation.
                    </p>

                    <div className="bg-white rounded-2xl border border-gray-100 p-5 text-left mb-6 space-y-3">
                        {[
                            ["Vehicle",        `${BOOKING.vehicle} (${BOOKING.plate})`],
                            ["Rental Period",  `${formatDate(BOOKING.startDate)} – ${formatDate(BOOKING.endDate)}`],
                            ["Pick-up Location",BOOKING.pickupLocation],
                            ["Total Paid",     formatRp(BOOKING.total)],
                            ["Method",         method === "transfer" ? "Bank Transfer" : method === "ewallet" ? "E-Wallet" : "Credit/Debit Card"],
                        ].map(([label, value]) => (
                            <div key={label} className="flex justify-between text-sm">
                                <span className="text-gray-400">{label}</span>
                                <span className="font-semibold text-gray-700 text-right max-w-[60%]">{value}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate("/my-bookings")}
                            className="flex-1 py-3 rounded-xl bg-[#1A3A5C] hover:bg-[#153050] text-white text-sm font-bold transition"
                        >
                            View My Bookings
                        </button>
                        <button
                            onClick={() => navigate("/vehicles")}
                            className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition"
                        >
                            Find Another Vehicle
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // ── PAYMENT FORM ──
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero */}
            <div className="bg-[#1A3A5C] px-6 pt-8 pb-10">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-white text-2xl font-bold mb-1">Payment Confirmation</h1>
                    <p className="text-white/60 text-sm">
                        Complete your payment before{" "}
                        <span className="text-orange-400 font-semibold">{BOOKING.deadline}</span>
                    </p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-3 gap-6">

                {/* ── LEFT: Payment Methods ── */}
                <div className="col-span-2 space-y-4">

                    {/* Method Selector */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-5">
                        <h2 className="text-sm font-bold text-gray-800 mb-4">Payment Method</h2>
                        <div className="grid grid-cols-3 gap-3">
                            {PAYMENT_METHODS.map((m) => (
                                <button
                                    key={m.id}
                                    id={`method-${m.id}`}
                                    onClick={() => setMethod(m.id)}
                                    className={`p-3 rounded-xl border-2 text-left transition ${
                                        method === m.id
                                            ? "border-orange-400 bg-orange-50"
                                            : "border-gray-100 hover:border-gray-200"
                                    }`}
                                >
                                    <div className="text-2xl mb-2">{m.icon}</div>
                                    <div className="text-xs font-bold text-gray-700">{m.label}</div>
                                    <div className="text-xs text-gray-400 mt-0.5">{m.desc}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ── Bank Transfer ── */}
                    {method === "transfer" && (
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-4">
                            <h2 className="text-sm font-bold text-gray-800">Select Destination Bank</h2>

                            <div className="grid grid-cols-2 gap-3">
                                {BANK_ACCOUNTS.map((b, i) => (
                                    <button
                                        key={b.bank}
                                        id={`bank-${b.bank.toLowerCase()}`}
                                        onClick={() => setBank(i)}
                                        className={`p-3 rounded-xl border-2 text-left transition ${
                                            selectedBank === i
                                                ? "border-orange-400 bg-orange-50"
                                                : "border-gray-100 hover:border-gray-200"
                                        }`}
                                    >
                                        <div className="text-lg mb-1">{b.logo}</div>
                                        <div className="text-sm font-bold text-gray-800">{b.bank}</div>
                                        <div className="text-xs text-gray-400">{b.holder}</div>
                                    </button>
                                ))}
                            </div>

                            {/* Account Number */}
                            <div className="bg-gray-50 rounded-xl p-4">
                                <div className="text-xs text-gray-400 mb-1">{BANK_ACCOUNTS[selectedBank].bank} Account Number</div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-bold text-[#1A3A5C] tracking-widest font-mono">
                                        {BANK_ACCOUNTS[selectedBank].account}
                                    </span>
                                    <button
                                        id="btn-copy"
                                        onClick={() => copyAccount(BANK_ACCOUNTS[selectedBank].account)}
                                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                                            copied
                                                ? "bg-green-100 text-green-600"
                                                : "bg-orange-100 text-orange-600 hover:bg-orange-200"
                                        }`}
                                    >
                                        {copied ? "✓ Copied" : "Copy"}
                                    </button>
                                </div>
                                <div className="text-xs text-gray-500 mt-1">a.n. {BANK_ACCOUNTS[selectedBank].holder}</div>
                            </div>

                            {/* Upload Proof */}
                            <div>
                                <div className="text-xs font-semibold text-gray-500 mb-2">Upload Transfer Proof</div>
                                {proofPreview ? (
                                    <div className="relative">
                                        <img
                                            src={proofPreview}
                                            alt="Transfer Proof"
                                            className="w-full max-h-52 object-cover rounded-xl border border-gray-200"
                                        />
                                        <button
                                            id="btn-remove-proof"
                                            onClick={() => { setProofFile(null); setProof(null); }}
                                            className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ) : (
                                    <label
                                        id="upload-proof"
                                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-orange-300 hover:bg-orange-50 transition"
                                    >
                                        <span className="text-2xl mb-1">📷</span>
                                        <span className="text-xs text-gray-400 font-medium">Click to upload photo / screenshot</span>
                                        <span className="text-xs text-gray-300 mt-0.5">JPG, PNG, PDF max. 5MB</span>
                                        <input
                                            type="file"
                                            accept="image/*,.pdf"
                                            className="hidden"
                                            onChange={handleFileChange}
                                        />
                                    </label>
                                )}
                            </div>
                        </div>
                    )}

                    {/* ── E-Wallet ── */}
                    {method === "ewallet" && (
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-4">
                            <h2 className="text-sm font-bold text-gray-800">Select E-Wallet</h2>
                            <div className="grid grid-cols-2 gap-3">
                                {EWALLET_OPTIONS.map((w) => (
                                    <button
                                        key={w.id}
                                        id={`wallet-${w.id}`}
                                        onClick={() => setWallet(w.id)}
                                        className={`p-4 rounded-xl border-2 flex items-center justify-between transition ${
                                            selectedWallet === w.id
                                                ? "border-orange-400 bg-orange-50"
                                                : `${w.color} hover:border-gray-300`
                                        }`}
                                    >
                                        <span className="text-sm font-bold text-gray-700">{w.label}</span>
                                        {selectedWallet === w.id && (
                                            <span className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs">✓</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                            <div className="bg-blue-50 rounded-xl p-4 text-xs text-blue-600 font-medium">
                                📱 You will be redirected to the {EWALLET_OPTIONS.find((w) => w.id === selectedWallet)?.label} app to complete the payment.
                            </div>
                        </div>
                    )}

                    {/* ── Kartu Kredit / Debit ── */}
                    {method === "card" && (
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-4">
                            <h2 className="text-sm font-bold text-gray-800">Card Information</h2>

                            {/* Card number */}
                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Card Number</label>
                                <input
                                    id="card-number"
                                    type="text"
                                    maxLength={19}
                                    placeholder="0000 0000 0000 0000"
                                    value={cardForm.number}
                                    onChange={(e) => {
                                        const v = e.target.value.replace(/\D/g, "").slice(0, 16);
                                        const fmt = v.match(/.{1,4}/g)?.join(" ") ?? v;
                                        setCardForm((p) => ({ ...p, number: fmt }));
                                    }}
                                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 font-mono tracking-widest"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Cardholder Name</label>
                                <input
                                    id="card-name"
                                    type="text"
                                    placeholder="Name on card"
                                    value={cardForm.name}
                                    onChange={(e) => setCardForm((p) => ({ ...p, name: e.target.value.toUpperCase() }))}
                                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 uppercase"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Expiry Date</label>
                                    <input
                                        id="card-expiry"
                                        type="text"
                                        maxLength={5}
                                        placeholder="MM/YY"
                                        value={cardForm.expiry}
                                        onChange={(e) => {
                                            const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                                            const fmt = v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
                                            setCardForm((p) => ({ ...p, expiry: fmt }));
                                        }}
                                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 font-mono"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 mb-1 block">CVV</label>
                                    <input
                                        id="card-cvv"
                                        type="password"
                                        maxLength={4}
                                        placeholder="•••"
                                        value={cardForm.cvv}
                                        onChange={(e) => setCardForm((p) => ({ ...p, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 font-mono"
                                    />
                                </div>
                            </div>
                            <div className="text-xs text-gray-400 flex items-center gap-1.5">
                                🔒 Your card details are encrypted and secure. We do not store card information.
                            </div>
                        </div>
                    )}
                </div>

                {/* ── RIGHT: Order Summary ── */}
                <div className="space-y-4">
                    <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-4">
                        <h2 className="text-sm font-bold text-gray-800 mb-4">Booking Summary</h2>

                        {/* Vehicle */}
                        <div className="bg-gray-50 rounded-xl p-3 mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white rounded-lg border border-gray-100 flex items-center justify-center text-xl shadow-sm">
                                    🚗
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-800">{BOOKING.vehicle}</div>
                                    <div className="text-xs text-gray-400">{BOOKING.plate} · {BOOKING.type}</div>
                                </div>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-2 text-xs mb-4">
                            {[
                                ["Pick-up",   formatDate(BOOKING.startDate)],
                                ["Return",    formatDate(BOOKING.endDate)],
                                ["Duration",  `${BOOKING.days} days`],
                                ["Location",  BOOKING.pickupLocation],
                                ["Driver",    BOOKING.driver],
                            ].map(([k, v]) => (
                                <div key={k} className="flex justify-between">
                                    <span className="text-gray-400">{k}</span>
                                    <span className="text-gray-600 font-medium text-right max-w-[55%]">{v}</span>
                                </div>
                            ))}
                        </div>

                        {/* Price Breakdown */}
                        <div className="border-t border-gray-100 pt-3 space-y-2 text-xs mb-4">
                            <div className="flex justify-between">
                                <span className="text-gray-400">{formatRp(BOOKING.pricePerDay)} × {BOOKING.days} days</span>
                                <span className="text-gray-600 font-medium">{formatRp(BOOKING.subtotal)}</span>
                            </div>
                            {BOOKING.driverFee > 0 && (
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Driver Fee</span>
                                    <span className="text-gray-600 font-medium">{formatRp(BOOKING.driverFee)}</span>
                                </div>
                            )}
                            <div className="flex justify-between">
                                <span className="text-gray-400">Insurance</span>
                                <span className="text-gray-600 font-medium">{formatRp(BOOKING.insurance)}</span>
                            </div>
                        </div>

                        <div className="bg-[#1A3A5C]/5 rounded-xl px-4 py-3 flex items-center justify-between mb-4">
                            <span className="text-sm font-semibold text-gray-600">Total</span>
                            <span className="text-lg font-bold text-[#1A3A5C]">{formatRp(BOOKING.total)}</span>
                        </div>

                        {/* Agreement */}
                        <label className="flex items-start gap-2.5 cursor-pointer mb-4">
                            <input
                                id="agree-checkbox"
                                type="checkbox"
                                checked={agree}
                                onChange={(e) => setAgree(e.target.checked)}
                                className="mt-0.5 accent-orange-500"
                            />
                            <span className="text-xs text-gray-500 leading-snug">
                                I agree to the{" "}
                                <span className="text-orange-500 font-semibold cursor-pointer hover:underline">
                                    terms & conditions
                                </span>{" "}
                                and{" "}
                                <span className="text-orange-500 font-semibold cursor-pointer hover:underline">
                                    cancellation policy
                                </span>{" "}
                                of DriveRent.
                            </span>
                        </label>

                        {error && (
                            <div className="bg-red-50 text-red-600 text-xs font-semibold px-3 py-2 rounded-lg mb-3">
                                ⚠ {error}
                            </div>
                        )}

                        <button
                            id="btn-pay-now"
                            onClick={handleSubmit}
                            className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition"
                        >
                            Pay Now · {formatRp(BOOKING.total)}
                        </button>

                        <button
                            onClick={() => navigate("/my-bookings")}
                            className="w-full py-2 mt-2 text-xs text-gray-400 hover:text-gray-600 transition"
                        >
                            ← Back to My Orders
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 py-5 text-center text-xs text-gray-400">
                © 2026 DriveRent Management System. All rights reserved.
            </div>
        </div>
    );
}
