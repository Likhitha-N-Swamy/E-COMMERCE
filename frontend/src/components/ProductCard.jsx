import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
	const { addItem } = useCart();
	return (
		<div className="border rounded-lg overflow-hidden flex flex-col">
			<img
	src={product.imageUrl}
	alt={product.name}
	className="h-48 w-full object-cover"
	referrerPolicy="no-referrer"
	onError={(e) => {
		e.currentTarget.src = "https://placehold.co/800x600?text=Image+Unavailable";
	}}
/>
			<div className="p-4 flex-1 flex flex-col">
				<h3 className="font-medium text-lg line-clamp-1">{product.name}</h3>
				<p className="text-sm text-gray-600 line-clamp-2 mt-1">{product.description}</p>
				<div className="mt-auto flex items-center justify-between pt-3">
					<span className="font-semibold">${product.price.toFixed(2)}</span>
					<div className="flex items-center gap-2">
					            <Link to={`/product/${product._id}`} className="text-sm border px-3 py-1 rounded hover:bg-gray-50">
						View
					</Link>
						<button
							onClick={() => addItem(product, 1)}
							className="text-sm bg-gray-900 text-white px-3 py-1 rounded"
						>
							Add to Cart
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}


