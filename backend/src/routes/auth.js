import express from "express";

const router = express.Router();

// Mock login: accepts any email/password and returns a fake token
router.post("/login", (req, res) => {
	const { email } = req.body || {};
	if (!email) {
		return res.status(400).json({ message: "Email is required" });
	}
	const token = "mock-token-" + Buffer.from(email).toString("base64");
	res.json({ token, user: { email } });
});

router.post("/logout", (_req, res) => {
	res.json({ success: true });
});

export default router;


