import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import FleetManagement from "./pages/FleetManagement";
import BookNow from "./pages/BookNow";
import Vehicles from "./pages/Vehicles";
import Reports from "./pages/Reports";
import MyOrders from "./pages/MyOrders";
import BookingManagement from "./pages/BookingManagement";
import UserAccounts from "./pages/UserAccounts";
import MyProfile from "./pages/MyProfile";
import Payment from "./pages/Payment";
import ReturnProcessing from "./pages/ReturnProcessing";
import PricingAndTariff from "./pages/PricingAndTariff";
import Settings from "./pages/Settings";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public */}
                    <Route path="/" element={<Navigate to="/login" />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* Customer only */}
                    <Route path="/vehicles"    element={<ProtectedRoute allowedRoles={["customer"]}><Vehicles /></ProtectedRoute>} />
                    <Route path="/booking"     element={<ProtectedRoute allowedRoles={["customer"]}><BookNow /></ProtectedRoute>} />
                    <Route path="/my-bookings" element={<ProtectedRoute allowedRoles={["customer"]}><MyOrders /></ProtectedRoute>} />
                    <Route path="/payment"     element={<ProtectedRoute allowedRoles={["customer"]}><Payment /></ProtectedRoute>} />
                    <Route path="/profile"     element={<ProtectedRoute allowedRoles={["customer"]}><MyProfile /></ProtectedRoute>} />

                    {/* Staff + Admin */}
                    <Route path="/dashboard"   element={<ProtectedRoute allowedRoles={["admin","staff"]}><Dashboard /></ProtectedRoute>} />
                    <Route path="/bookings"    element={<ProtectedRoute allowedRoles={["admin","staff"]}><BookingManagement /></ProtectedRoute>} />
                    <Route path="/returns"     element={<ProtectedRoute allowedRoles={["admin","staff"]}><ReturnProcessing /></ProtectedRoute>} />

                    {/* Admin only */}
                    <Route path="/fleet"       element={<ProtectedRoute allowedRoles={["admin"]}><FleetManagement /></ProtectedRoute>} />
                    <Route path="/users"       element={<ProtectedRoute allowedRoles={["admin"]}><UserAccounts /></ProtectedRoute>} />
                    <Route path="/pricing"     element={<ProtectedRoute allowedRoles={["admin"]}><PricingAndTariff /></ProtectedRoute>} />
                    <Route path="/reports"     element={<ProtectedRoute allowedRoles={["admin"]}><Reports /></ProtectedRoute>} />
                    <Route path="/settings"    element={<ProtectedRoute allowedRoles={["admin"]}><Settings /></ProtectedRoute>} />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/login" />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);