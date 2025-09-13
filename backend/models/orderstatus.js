import mongoose from "mongoose";


const paymentSchema = new mongoose.Schema(
  {
    collect_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order", // reference to Order schema (_id)
      required: true,
    },
    order_amount: {
      type: Number,
      required: true,
    },
    transaction_amount: {
      type: Number,
      required: true,
    },
    payment_mode: {
      type: String,
      required: true,
    },
    payment_details: {
      type: String,
    },
    bank_reference: {
      type: String,
    },
    payment_message: {
      type: String,
    },
    status: {
      type: String,
      required: true,
    },
    error_message: {
      type: String,
    },
    payment_time: {
      type: Date,
      default: Date.now, // automatic current date/time
    },
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
