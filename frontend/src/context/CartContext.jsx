import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const load = async () => {
			const email = localStorage.getItem("userEmail");
			if (!email) {
				const stored = localStorage.getItem("cart");
				if (stored) setItems(JSON.parse(stored));
				return;
			}
			try {
				setLoading(true);
				const { data } = await api.get("/cart", { headers: { "x-user-email": email } });
				setItems(data.items || []);
			} catch {
				const stored = localStorage.getItem("cart");
				if (stored) setItems(JSON.parse(stored));
			} finally {
				setLoading(false);
			}
		};
		load();
	}, []);

	useEffect(() => {
		localStorage.setItem("cart", JSON.stringify(items));
	}, [items]);

	const refreshFromServer = async () => {
		const email = localStorage.getItem("userEmail");
		if (!email) return;
		try {
			const { data } = await api.get("/cart", { headers: { "x-user-email": email } });
			setItems(data.items || []);
		} catch {}
	};

	const addItem = async (product, quantity = 1) => {
		const email = localStorage.getItem("userEmail");
		if (email && !String(product._id).startsWith("demo-")) {
			try {
				await api.post("/cart", { productId: product._id, quantity }, { headers: { "x-user-email": email } });
				await refreshFromServer();
				return;
			} catch {}
		}
		setItems(prev => {
			const existing = prev.find(i => i._id === product._id);
			if (existing) {
				return prev.map(i => (i._id === product._id ? { ...i, quantity: i.quantity + quantity } : i));
			}
			return [...prev, { ...product, quantity }];
		});
	};

	const removeItem = async (id) => {
		const email = localStorage.getItem("userEmail");
		if (email && !String(id).startsWith("demo-")) {
			try {
				await api.delete(`/cart/${id}`, { headers: { "x-user-email": email } });
				await refreshFromServer();
				return;
			} catch {}
		}
		setItems(prev => prev.filter(i => i._id !== id));
	};

	const updateQuantity = async (id, quantity) => {
		const current = items.find(i => i._id === id);
		if (!current) return;
		const email = localStorage.getItem("userEmail");
		if (email && !String(id).startsWith("demo-")) {
			try {
				// Simplest: remove and re-add with desired quantity
				await api.delete(`/cart/${id}`, { headers: { "x-user-email": email } });
				if (quantity > 0) {
					await api.post("/cart", { productId: id, quantity }, { headers: { "x-user-email": email } });
				}
				await refreshFromServer();
				return;
			} catch {}
		}
		setItems(prev => prev.map(i => (i._id === id ? { ...i, quantity } : i)));
	};

	const clear = () => setItems([]);

	const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

	const value = useMemo(() => ({ items, addItem, removeItem, updateQuantity, clear, total, loading }), [items, total, loading]);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
	return useContext(CartContext);
}


