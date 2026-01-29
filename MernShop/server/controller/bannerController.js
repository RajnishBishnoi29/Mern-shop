import Banner from "../models/Banner.js";

// ⭐ Get banners (with pagination)
export const getBanners = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const banners = await Banner.find().skip(skip).limit(limit);
    const total = await Banner.countDocuments();

    res.json({
      banners,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching banners" });
  }
};

// ⭐ Create banner
export const createBanner = async (req, res) => {
  try {
    const banner = new Banner(req.body);
    await banner.save();
    res.json({ success: true, banner });
  } catch (err) {
    res.status(500).json({ message: "Error uploading banner" });
  }
};

// ⭐ Delete banner
export const deleteBanner = async (req, res) => {
  try {
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Banner deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting banner" });
  }
};
