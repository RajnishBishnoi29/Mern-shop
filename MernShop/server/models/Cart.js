import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: {
    type: String, // or mongoose.Schema.Types.ObjectId if linked to User
    required: true,
    unique: true
  },
  items: [
    {
      productId: {
        type: String, // or ObjectId if referencing Product
        required: true,
      },
      quantity: {
        type: Number,
        default: 1,
      },
    },
  ],
}, { timestamps: true });

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
