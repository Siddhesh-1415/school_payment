import Payment from "../models/orderstatus.js";
import WebhookLog from "../models/Webhook.js";

export const handleWebhook = async (req, res) => {
  try {
    const payload = req.body;

    // 1️⃣ Save webhook log
    await WebhookLog.create({
      event: "PAYMENT_UPDATE",
      payload,
      status: payload.order_info.status || "pending"
    });

    // 2️⃣ Update OrderStatus in DB
    const { order_info } = payload;

    await OrderStatus.findOneAndUpdate(
      { collect_id: order_info.order_id }, // map order_id to collect_id
      {
        transaction_amount: order_info.transaction_amount,
        status: order_info.status,
        payment_mode: order_info.payment_mode,
        bank_reference: order_info.bank_reference,
        payment_details: order_info.payemnt_details,
        payment_message: order_info.Payment_message,
        payment_time: order_info.payment_time,
        error_message: order_info.error_message
      },
      { new: true, upsert: true } // create if not exist
    );

    // 3️⃣ Return success
    res.status(200).json({ message: "Webhook processed successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Webhook processing failed" });
  }
};
