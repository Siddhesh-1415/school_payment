import express from "express";
import dotenv from 'dotenv';
import connectDB from "./config/db.js"
import transactionRoutes from "./routes/transactionRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import webhookRoutes from "./routes/webhookRoutes.js";
import authRoutes from "./routes/authRoutes.js";






dotenv.config();
connectDB();
const app = express();



app.use("/api", transactionRoutes);
app.use("/api", paymentRoutes);
app.use("/api", webhookRoutes);
app.use("/api/auth", authRoutes);





app.listen ( () =>console.log("server is running on port 8000"))



