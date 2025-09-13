import Payment from "../models/orderstatus.js";
import Order from "../models/Order.js";

// 1️⃣ Fetch all transactions
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Payment.aggregate([
      {
        $lookup: {
          from: "orders",
          localField: "collect_id",
          foreignField: "_id",
          as: "order_info"
        }
      },
      { $unwind: "$order_info" },
      {
        $project: {
          collect_id: 1,
          school_id: "$order_info.school_id",
          gateway: "$order_info.gateway_name",
          order_amount: 1,
          transaction_amount: 1,
          status: 1,
          custom_order_id: "$_id"
        }
      }
    ]);

    res.status(200).json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 2️⃣ Fetch transactions by school
export const getTransactionsBySchool = async (req, res) => {
  try {
    const { schoolId } = req.params;

    const transactions = await Payment.aggregate([
      {
        $lookup: {
          from: "orders",
          localField: "collect_id",
          foreignField: "_id",
          as: "order_info"
        }
      },
      { $unwind: "$order_info" },
      { $match: { "order_info.school_id": schoolId } },
      {
        $project: {
          collect_id: 1,
          school_id: "$order_info.school_id",
          gateway: "$order_info.gateway_name",
          order_amount: 1,
          transaction_amount: 1,
          status: 1,
          custom_order_id: "$_id"
        }
      }
    ]);

    res.status(200).json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 3️⃣ Check transaction status by custom_order_id
export const getTransactionStatus = async (req, res) => {
  try {
    const { custom_order_id } = req.params;

    const transaction = await Payment.findById(custom_order_id).select("status");

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.status(200).json({ status: transaction.status });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
