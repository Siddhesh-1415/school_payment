import mongoose from "mongoose";


const orderSchema = new mongoose.Schema(
  {
    school_id: {
      type: mongoose.Schema.Types.Mixed, // ObjectId or String
      required: true,
    },
    trustee_id: {
      type: mongoose.Schema.Types.Mixed, // ObjectId or String
      required: true,
    },
    student_info: {
      name: { 
        type: String,
        required: true
      },
      id: {
        type: String,
        required: true
      },
      email: {
        type: String,
        required: true
      },
    },

    
    gateway_name: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
