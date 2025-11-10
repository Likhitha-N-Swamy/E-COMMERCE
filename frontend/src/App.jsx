import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
	return (
		<CartProvider>
			<div className="min-h-screen flex flex-col">
				<Navbar />
				<main className="flex-1">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/product/:id" element={<ProductDetails />} />
						<Route path="/cart" element={<Cart />} />
						<Route path="/login" element={<Login />} />
						<Route path="*" element={<Navigate to="/" replace />} />
					</Routes>
				</main>
				<footer className="border-t">
					<div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-500">
						© {new Date().getFullYear()} ecommerce-site
					</div>
				</footer>
			</div>
		</CartProvider>
	);
}

export default App;


