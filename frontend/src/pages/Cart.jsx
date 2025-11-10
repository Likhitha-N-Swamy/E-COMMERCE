import { useCart } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";

export default function Cart() {
	const { items, removeItem, updateQuantity, total, clear, loading } = useCart();

	return (
		<div className="max-w-6xl mx-auto px-4 py-8">
			<h1 className="text-2xl font-semibold mb-6">Your Cart</h1>
			{loading && <div className="mb-4 text-sm text-gray-600">Syncing with server...</div>}
			{items.length === 0 ? (
				<p>Your cart is empty.</p>
			) : (
				<div className="grid md:grid-cols-3 gap-8">
					<div className="md:col-span-2 space-y-4">
						{items.map(i => (
							<CartItem
								key={i._id}
								item={i}
								onRemove={() => removeItem(i._id)}
								onQuantity={(q) => updateQuantity(i._id, q)}
							/>
						))}
					</div>
					<div className="border p-4 rounded h-fit">
						<div className="flex items-center justify-between">
							<span className="text-lg font-medium">Total</span>
							<span className="text-lg font-semibold">${total.toFixed(2)}</span>
						</div>
						<button className="w-full bg-gray-900 text-white px-4 py-2 rounded mt-4">Checkout</button>
						<button onClick={clear} className="w-full text-sm text-gray-600 mt-2">Clear Cart</button>
					</div>
				</div>
			)}
		</div>
	);
}


