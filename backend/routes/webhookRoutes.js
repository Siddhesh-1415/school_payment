import express from "express";
import { handleWebhook } from "../controllers/webhookController.js";
// import { protect } from "../middleware/authMiddleware.js"; // optional

const router = express.Router();

// If you want auth protection
// router.post("/webhook", protect, handleWebhook);

// Usually webhook is public endpoint
router.post("/webhook", handleWebhook);

export default router;
