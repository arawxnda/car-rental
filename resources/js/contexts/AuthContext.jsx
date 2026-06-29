import React, { createContext, useContext, useState } from "react";
import api from "../lib/api";

const AuthContext = createContext(null);

export const ROLE_HOME = {
    admin:    "/dashboard",
    staff:    "/dashboard",
    customer: "/vehicles",
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem("dr_user");
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const login = async (username, password) => {
        try {
            const res = await api.post("/login", { username, password });
            const { token, user: userData } = res.data;
            localStorage.setItem("dr_token", token);
            localStorage.setItem("dr_user", JSON.stringify(userData));
            setUser(userData);
            return { success: true, user: userData };
        } catch (err) {
            return {
                success: false,
                message: err.response?.data?.message ?? "Login failed. Please try again.",
            };
        }
    };

    const logout = async () => {
        try { await api.post("/logout"); } catch (_) {}
        localStorage.removeItem("dr_token");
        localStorage.removeItem("dr_user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
