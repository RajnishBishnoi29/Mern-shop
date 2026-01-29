import express from "express";
import {
  register,
  login,
  logout,
  me,
  updateProfile, // ✅ added new controller
} from "../controller/authController.js";

const authRouter = express.Router();

// 🆕 Register new user or admin
authRouter.post("/register", register);

// 🔐 Login user/admin
authRouter.post("/login", login);

// 🚪 Logout user/admin
authRouter.post("/logout", logout);

// 👤 Get current logged-in user info
authRouter.get("/me", me);

// ✏️ Update user/admin profile (requires authentication)
authRouter.put("/update-profile", updateProfile);

export default authRouter;
