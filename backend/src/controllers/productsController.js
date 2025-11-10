import mongoose from "mongoose";
import { Product } from "../models/Product.js";
import { demoProducts } from "../utils/seedData.js";

const isDbConnected = () => mongoose.connection && mongoose.connection.readyState === 1;

export const getProducts = async (_req, res) => {
	try {
		if (isDbConnected()) {
			const items = await Product.find().sort({ createdAt: -1 });
			if (!items.length) return res.json(demoProducts);
			return res.json(items);
		}
		return res.json(demoProducts);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Failed to fetch products" });
	}
};

export const getProductById = async (req, res) => {
	const { id } = req.params;
	try {
		if (isDbConnected() && mongoose.isValidObjectId(id)) {
			const item = await Product.findById(id);
			if (item) return res.json(item);
		}
		const fallback = demoProducts.find(p => p._id === id);
		if (fallback) return res.json(fallback);
		res.status(404).json({ message: "Product not found" });
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Failed to fetch product" });
	}
};


