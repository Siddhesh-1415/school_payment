import express from "express";
import {
  getAllTransactions,
  getTransactionsBySchool,
  getTransactionStatus
} from "../controllers/transactionController.js";

const router = express.Router();

// Route definitions
router.get("/transactions", getAllTransactions);
router.get("/transactions/school/:schoolId", getTransactionsBySchool);
router.get("/transaction-status/:custom_order_id", getTransactionStatus);

export default router;
