import Coupon from "../models/Coupon.js";

// ⭐ Get all coupons with pagination
export const getCoupons = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const coupons = await Coupon.find().skip(skip).limit(limit);
    const total = await Coupon.countDocuments();

    res.json({
      coupons,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching coupons" });
  }
};

// ⭐ Create a new coupon
export const createCoupon = async (req, res) => {
  try {
    const coupon = new Coupon(req.body);
    await coupon.save();
    res.json({ success: true, coupon });
  } catch (err) {
    res.status(500).json({ message: "Error adding coupon" });
  }
};

// ⭐ Update a coupon
export const updateCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!coupon) return res.status(404).json({ message: "Coupon not found" });

    res.json({ success: true, coupon });
  } catch (err) {
    res.status(500).json({ message: "Error updating coupon" });
  }
};

// ⭐ Delete a coupon
export const deleteCoupon = async (req, res) => {
  try {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Coupon deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting coupon" });
  }
};
