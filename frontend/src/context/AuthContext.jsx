import { createContext, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [token, setToken] = useState(null);

	useEffect(() => {
		const stored = localStorage.getItem("auth");
		if (stored) {
			const parsed = JSON.parse(stored);
			setUser(parsed.user);
			setToken(parsed.token);
		}
	}, []);

	useEffect(() => {
		if (token) {
			axios.defaults.headers.common.Authorization = `Bearer ${token}`;
		} else {
			delete axios.defaults.headers.common.Authorization;
		}
	}, [token]);

	const login = async (email, password) => {
		const { data } = await axios.post(`${API_BASE}/auth/login`, { email, password });
		setUser(data.user);
		setToken(data.token);
		localStorage.setItem("auth", JSON.stringify(data));
	};

	const logout = () => {
		setUser(null);
		setToken(null);
		localStorage.removeItem("auth");
	};

	const value = useMemo(() => ({ user, token, login, logout }), [user, token]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	return useContext(AuthContext);
}


