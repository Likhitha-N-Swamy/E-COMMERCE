import mongoose from "mongoose";

export const connectToDatabase = async () => {
	const uri = process.env.MONGODB_URI;
	if (!uri) {
		console.warn("MONGODB_URI not set. Running in demo mode without DB.");
		return;
	}
	try {
		await mongoose.connect(uri);
		console.log("Connected to MongoDB Atlas");
	} catch (err) {
		console.error("Failed to connect to MongoDB. Continuing in demo mode.", err.message);
	}
};


