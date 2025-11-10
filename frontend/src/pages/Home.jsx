import { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import ProductCard from "../components/ProductCard.jsx";
import { demoProducts } from "../data/demoProducts.js";

export default function Home() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const run = async () => {
			try {
				const { data } = await api.get("/products");
				setProducts(data);
			} catch (e) {
				setProducts(demoProducts);
				setError(null);
			} finally {
				setLoading(false);
			}
		};
		run();
	}, []);

	if (loading) return <div className="max-w-6xl mx-auto px-4 py-8">Loading...</div>;
	if (error) return <div className="max-w-6xl mx-auto px-4 py-8 text-red-600">{error}</div>;

	return (
		<div className="max-w-6xl mx-auto px-4 py-8">
			<h1 className="text-2xl font-semibold mb-6">Products</h1>
			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
				{products.map(p => (
					<ProductCard key={p._id} product={p} />
				))}
			</div>
		</div>
	);
}


