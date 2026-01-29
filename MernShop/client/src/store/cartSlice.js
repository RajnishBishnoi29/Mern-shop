import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: JSON.parse(localStorage.getItem("cart")) || [],
    paymentMethod: localStorage.getItem("paymentMethod") || "",
  },

  reducers: {
    addToCart: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload
      );
      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    clearCart: (state) => {
      state.items = [];
      state.paymentMethod = "";
      localStorage.removeItem("cart");
      localStorage.removeItem("paymentMethod");
    },

    setCart: (state, action) => {
      state.items = Array.isArray(action.payload) ? action.payload : [];
      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      localStorage.setItem("paymentMethod", action.payload);
    },

    // ⭐ ADD THIS REDUCER
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((item) => item.productId === id);

      if (item) {
        item.quantity = quantity;
      }

      localStorage.setItem("cart", JSON.stringify(state.items));
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  clearCart,
  setCart,
  setPaymentMethod,
  updateQuantity, // ⭐ EXPORT THIS TOO
} = cartSlice.actions;

export default cartSlice.reducer;
