import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const navigate = useNavigate();

	const onSubmit = async (e) => {
		e.preventDefault();
		setError(null);
		setLoading(true);
		try {
			if (!email) throw new Error("Email required");
			localStorage.setItem("userEmail", email);
			navigate("/");
		} catch (e) {
			setError("Login failed");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="max-w-md mx-auto px-4 py-12">
			<h1 className="text-2xl font-semibold mb-6">Login</h1>
			<form onSubmit={onSubmit} className="space-y-4">
				<div>
					<label className="block text-sm text-gray-700 mb-1">Email</label>
					<input
						type="email"
						className="w-full border rounded px-3 py-2"
						placeholder="you@example.com"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
				</div>
				{error && <div className="text-red-600 text-sm">{error}</div>}
				<button
					type="submit"
					disabled={loading}
					className="w-full bg-gray-900 text-white px-4 py-2 rounded"
				>
					{loading ? "Signing in..." : "Sign In"}
				</button>
			</form>
		</div>
	);
}


