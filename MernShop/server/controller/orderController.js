import Order from '../models/Order.js'
import Product from '../models/Product.js'


// Create order (mock payment)
export const createMyOrder = async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      paymentMethod = "cod",
      totalPrice,
      discount = 0,
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Items required to place order",
      });
    }

    // ⭐ Validate each item and compute totals safely
    const populated = [];

    for (const it of items) {
      const p = await Product.findById(it.productId);

      if (!p) {
        return res.status(400).json({
          success: false,
          message: `Invalid product in cart`,
        });
      }

      // Check stock before placing order
      if (p.stock < it.qty) {
        return res.status(400).json({
          success: false,
          message: `Only ${p.stock} items left for ${p.title}`,
        });
      }

      populated.push({
        product: p._id,
        qty: it.qty,
        priceAtPurchase: p.price,
      });
    }

    // ⭐ Calculate total based on purchase price
    const calculatedTotal = populated.reduce(
      (sum, it) => sum + it.qty * it.priceAtPurchase,
      0
    );

    // ⭐ If frontend sent final total after coupon discount, accept it
    const finalAmount = totalPrice || calculatedTotal;

    // ⭐ Deduct stock
    for (const it of populated) {
      const p = await Product.findById(it.product);
      p.stock -= it.qty;
      await p.save();
    }

    // ⭐ Create order entry
    const order = await Order.create({
      user: req.user.id,
      items: populated,
      total: calculatedTotal, // original price total
      discount,
      finalAmount,
      payment: {
        method: paymentMethod,
        paid: paymentMethod !== "cod",
      },
      shippingAddress,
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

  } catch (err) {
    console.error("ORDER ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Server error while placing order",
    });
  }
};


// My orders
export const myOrder = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).populate('items.product');
  res.json(orders);
}

// Get all orders (Admin only)
// Get all orders (Admin only) — FILTERED per admin's products
export const allOrders = async (req, res) => {
  try {
    const adminId = req.user.id; // logged-in admin ID

    // 1️⃣ Find all products created by this admin
    const adminProducts = await Product.find({ createdBy: adminId }).select("_id");

    const productIds = adminProducts.map((p) => p._id);

    // 2️⃣ Find orders containing these products only
    const orders = await Order.find({
      "items.product": { $in: productIds },
    })
      .sort({ createdAt: -1 })
      .populate("user", "email")
      .populate("items.product", "title price");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

