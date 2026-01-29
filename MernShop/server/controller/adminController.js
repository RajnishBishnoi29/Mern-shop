import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

export const dashboardStats = async (req, res) => {
  try {
    const [
      totalProducts,
      totalOrders,
      totalCustomers,
      lowStockProducts
    ] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments({ role: "user" }),
      Product.find({ stock: { $lt: 5 } }).select("title stock")
    ]);

    res.json({
      totalProducts,
      totalOrders,
      totalCustomers,
      lowStockProducts
    });
  } catch (error) {
    res.status(500).json({ message: "Dashboard stats error" });
  }
};
