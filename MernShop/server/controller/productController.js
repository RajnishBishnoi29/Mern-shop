import Product from "../models/Product.js";
import User from "../models/User.js";

// Get all products
export const getProduct = async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    const filter = {};

    if (category) {
     filter.category = { $regex: new RegExp(`^${category}$`, "i") };
    }

    if (minPrice || maxPrice) {
      filter.price = {}; 
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; 

// Get product by ID
export const getProductId = async (req, res) => {
  try {
    const doc = await Product.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Not found" });
    res.json(doc);
  } catch (error) {
    console.error("getProductId error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getMyProduct = async (req, res) => {
  try {
    const products = await Product.find({createdBy: req.user.id})
    console.log('getMyProduct: req.user =', req.user);
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Create new product
export const toCreateProduct = async (req, res) => {
  try {
    const { title, description, price, images, stock, category } = req.body;

    if (!title || !price) {
      return res.status(400).json({ message: "Title and price are required" });
    }

    const created = await Product.create({
      title,
      description,
      price,
      images,   // <-- link will be stored here
      stock,
      category,
      createdBy: req.user.id
    });

    res.status(201).json(created);
  } catch (error) {
    console.error("toCreateProduct error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// Update product
export const toUpdateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      createdBy: req.user.id
    });

    if (!product) {
      return res.status(403).json({
        message: "Not authorized to update this product"
      });
    }

    Object.assign(product, req.body);
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Delete product
export const toDeleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user.id
    });

    if (!product) {
      return res.status(403).json({
        message: "Not authorized to delete this product"
      });
    }

    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
