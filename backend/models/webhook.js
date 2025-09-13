import mongoose from "mongoose";


const webhookLogSchema = new mongoose.Schema(
  {
    event: {
      type: String, // e.g. "PAYMENT_SUCCESS", "PAYMENT_FAILED"
      required: true,
    },
    payload: {
      type: mongoose.Schema.Types.Mixed, // raw webhook data (flexible JSON)
      required: true,
    },
    response: {
      type: mongoose.Schema.Types.Mixed, // response given by our server (optional)
    },
    status: {
      type: String, // success / failed
      default: "pending",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const WebhookLog = mongoose.model("WebhookLog", webhookLogSchema);

export default WebhookLog;
