import dotenv from "dotenv";
import mongoose from "mongoose";
import { Product } from "./models/Product.js";
import { demoProducts } from "./utils/seedData.js";

dotenv.config();

const run = async () => {
	try {
		if (!process.env.MONGODB_URI) {
			console.error("MONGODB_URI not set. Aborting seed.");
			process.exit(1);
		}
		await mongoose.connect(process.env.MONGODB_URI);
		await Product.deleteMany({});
		const toInsert = demoProducts.map(p => ({
			name: p.name,
			description: p.description,
			price: p.price,
			imageUrl: p.imageUrl,
			category: p.category,
			inStock: p.inStock
		}));
		await Product.insertMany(toInsert);
		console.log("Seeded products:", toInsert.length);
		process.exit(0);
	} catch (err) {
		console.error(err);
		process.exit(1);
	}
};

run();


