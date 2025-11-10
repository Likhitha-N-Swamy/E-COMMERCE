import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api.js";
import { useCart } from "../context/CartContext.jsx";
import { demoProducts } from "../data/demoProducts.js";

export default function ProductDetails() {
	const { id } = useParams();
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const { addItem } = useCart();

	useEffect(() => {
		const run = async () => {
			setLoading(true);
			try {
				const { data } = await api.get(`/products/${id}`);
				setProduct(data);
			} catch {
				const fallback = demoProducts.find(p => p._id === id);
				if (fallback) setProduct(fallback);
				else setError("Failed to load product");
			} finally {
				setLoading(false);
			}
		};
		run();
	}, [id]);

	if (loading) return <div className="max-w-6xl mx-auto px-4 py-8">Loading...</div>;
	if (error) return <div className="max-w-6xl mx-auto px-4 py-8 text-red-600">{error}</div>;
	if (!product) return null;

	return (
		<div className="max-w-6xl mx-auto px-4 py-8">
			<div className="grid md:grid-cols-2 gap-8">
				<img src={product.imageUrl} alt={product.name} className="w-full h-80 object-cover rounded" />
				<div>
					<h1 className="text-2xl font-semibold">{product.name}</h1>
					<p className="text-gray-600 mt-2">{product.description}</p>
					<div className="mt-6 flex items-center justify-between">
						<span className="text-xl font-semibold">${product.price.toFixed(2)}</span>
						<button
							className="bg-gray-900 text-white px-4 py-2 rounded"
							onClick={() => addItem(product, 1)}
						>
							Add to Cart
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}


