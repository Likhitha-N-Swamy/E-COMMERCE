export default function CartItem({ item, onRemove, onQuantity }) {
	return (
		<div className="flex items-center gap-4 border p-4 rounded">
			<img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded" />
			<div className="flex-1">
				<div className="font-medium">{item.name}</div>
				<div className="text-sm text-gray-600">${item.price.toFixed(2)}</div>
				<div className="mt-2 flex items-center gap-2">
					<label className="text-sm text-gray-600">Qty</label>
					<input
						type="number"
						min="1"
						value={item.quantity}
						onChange={(e) => onQuantity(Number(e.target.value))}
						className="w-20 border rounded px-2 py-1"
					/>
					<button className="text-sm text-red-600" onClick={onRemove}>Remove</button>
				</div>
			</div>
		</div>
	);
}


