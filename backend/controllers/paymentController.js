import axios from "axios";
import jwt from "jsonwebtoken";
import Order from "../models/Order.js";
import Payment from "../models/orderstatus.js";

export const createPayment = async (req, res) => {
  try {
    const { school_id, trustee_id, student_info, order_amount } = req.body;

    // 1️⃣ Create Order in DB
    const order = await Order.create({
      school_id,
      trustee_id,
      student_info,
      gateway_name: "PhonePe", // example, can be dynamic
    });

    // 2️⃣ Prepare payload for Payment API
    const payload = {
      school_id,
      amount: order_amount,
      callback_url: "http://localhost:8000/api/payment-callback",
      custom_order_id: order._id.toString(),
    };

    // 3️⃣ Generate JWT signed payload if required by API
    const token = jwt.sign(payload, process.env.PG_KEY, { expiresIn: "5m" });

    // 4️⃣ Call Payment API (create-collect-request)
    const response = await axios.post(
      "https://dev-vanilla.edviron.com/erp/create-collect-request",
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.API_KEY}`,
        },
      }
    );

    // 5️⃣ Save initial OrderStatus
    await OrderStatus.create({
      collect_id: order._id,
      order_amount,
      status: "pending",
      payment_message: "Payment initiated",
    });

    // 6️⃣ Return redirect link from API response
    res.status(200).json({ payment_url: response.data.payment_url });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Payment creation failed" });
  }
};
