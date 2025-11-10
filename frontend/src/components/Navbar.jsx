import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
	const location = useLocation();
	const navigate = useNavigate();
	const [email, setEmail] = useState(null);

	useEffect(() => {
		setEmail(localStorage.getItem("userEmail"));
	}, [location]);

	return (
		<header className="border-b bg-white/70 backdrop-blur">
			<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
				<Link to="/" className="text-xl font-semibold">ecommerce-site</Link>
				<nav className="flex items-center gap-4">
					<Link to="/" className="text-sm hover:underline">Home</Link>
					<Link to="/cart" className="text-sm hover:underline">Cart</Link>
					{email ? (
						<button
							onClick={() => { localStorage.removeItem("userEmail"); navigate("/"); }}
							className="text-sm bg-gray-900 text-white px-3 py-1 rounded"
						>
							Logout
						</button>
					) : (
						<Link to="/login" className="text-sm bg-gray-900 text-white px-3 py-1 rounded">Login</Link>
					)}
				</nav>
			</div>
		</header>
	);
}


