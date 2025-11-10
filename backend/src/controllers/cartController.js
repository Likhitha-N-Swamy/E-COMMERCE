import mongoose from "mongoose";
import { User } from "../models/User.js";
import { Cart } from "../models/Cart.js";
import { Product } from "../models/Product.js";

const ensureUser = async (email) => {
	if (!email) throw new Error("Missing x-user-email header");
	let user = await User.findOne({ email });
	if (!user) {
		user = await User.create({ email });
	}
	return user;
};

export const getCart = async (req, res) => {
	try {
		if (!(mongoose.connection && mongoose.connection.readyState === 1)) {
			return res.json({ items: [] });
		}
		const email = req.header("x-user-email");
		const user = await ensureUser(email);
		let cart = await Cart.findOne({ user: user._id }).populate("items.product");
		if (!cart) {
			cart = await Cart.create({ user: user._id, items: [] });
		}
		res.json({
			items: cart.items.map(i => ({
				_id: i.product._id.toString(),
				name: i.product.name,
				price: i.product.price,
				imageUrl: i.product.imageUrl,
				quantity: i.quantity
			}))
		});
	} catch (err) {
		console.error(err);
		res.status(400).json({ message: err.message || "Failed to fetch cart" });
	}
};

export const addToCart = async (req, res) => {
	try {
		if (!(mongoose.connection && mongoose.connection.readyState === 1)) {
			return res.status(503).json({ message: "Cart requires DB connection" });
		}
		const email = req.header("x-user-email");
		const { productId, quantity = 1 } = req.body || {};
		if (!productId) return res.status(400).json({ message: "productId is required" });
		const user = await ensureUser(email);
		const product = await Product.findById(productId);
		if (!product) return res.status(404).json({ message: "Product not found" });

		let cart = await Cart.findOne({ user: user._id });
		if (!cart) cart = await Cart.create({ user: user._id, items: [] });
		const existing = cart.items.find(i => i.product.toString() === productId);
		if (existing) {
			existing.quantity += Number(quantity);
		} else {
			cart.items.push({ product: product._id, quantity: Number(quantity) });
		}
		await cart.save();
		return res.status(201).json({ success: true });
	} catch (err) {
		console.error(err);
		res.status(400).json({ message: err.message || "Failed to add to cart" });
	}
};

export const removeFromCart = async (req, res) => {
	try {
		if (!(mongoose.connection && mongoose.connection.readyState === 1)) {
			return res.status(503).json({ message: "Cart requires DB connection" });
		}
		const email = req.header("x-user-email");
		const { id } = req.params;
		const user = await ensureUser(email);
		let cart = await Cart.findOne({ user: user._id });
		if (!cart) return res.status(404).json({ message: "Cart not found" });
		const before = cart.items.length;
		cart.items = cart.items.filter(i => i.product.toString() !== id);
		if (cart.items.length === before) {
			return res.status(404).json({ message: "Item not in cart" });
		}
		await cart.save();
		res.json({ success: true });
	} catch (err) {
		console.error(err);
		res.status(400).json({ message: err.message || "Failed to remove from cart" });
	}
};


