import { createSlice } from "@reduxjs/toolkit";
import {clearCart} from "./cartSlice";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, logout } = userSlice.actions;

export const logoutAndClearCart = () => (dispatch) => {
  dispatch(logout());
  dispatch(clearCart());
};

export default userSlice.reducer;
