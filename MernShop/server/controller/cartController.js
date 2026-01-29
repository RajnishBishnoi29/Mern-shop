import Cart from "../models/Cart.js";

// Get a user's cart
export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      // Auto-create cart if not found
      cart = new Cart({ userId: req.params.userId, items: [] });
      await cart.save();
      return res.status(201).json(cart);
    }

    res.json(cart);
    console.log("Fetching cart for user:", req.params.userId);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      cart = new Cart({ userId: req.params.userId, items: [] });
    }

    const itemIndex = cart.items.findIndex(i => i.productId === productId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Clear cart
export const clearCart = async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.params.userId });
    res.json({ message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
