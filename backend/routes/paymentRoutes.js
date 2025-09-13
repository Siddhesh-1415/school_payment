import express from "express";
import { createPayment } from "../controllers/paymentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// JWT protected route
router.post("/create-payment", protect, createPayment);

export default router;
