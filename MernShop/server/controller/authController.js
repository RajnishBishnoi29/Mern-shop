import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

// 🆕 Register a new account
export const register = async (req, res) => {
  const {
    name,
    email,
    password,
    role,
    address,
    shopName,
    shopAddress,
    bankDetails,
  } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields: name, email, password, or role",
    });
  }

  if (role === "user" && !address) {
    return res.status(400).json({
      success: false,
      message: "Address is required for user registration",
    });
  }

  if (role === "admin" && (!shopName || !shopAddress || !bankDetails)) {
    return res.status(400).json({
      success: false,
      message:
        "Shop name, shop address, and bank details are required for admin registration",
    });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userData = {
      name,
      email,
      password: hashedPassword,
      role,
    };

    if (role === "user") {
      userData.address = address;
    } else if (role === "admin") {
      userData.shopName = shopName;
      userData.shopAddress = shopAddress;
      userData.bankDetails = bankDetails;
    }

    const user = new User(userData);
    await user.save();

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during registration",
      error: error.message,
    });
  }
};

// 🧠 Login function
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Missing login credentials",
    });
  }

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res
        .status(400)
        .json({ success: false, message: "Invalid email address" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res
        .status(400)
        .json({ success: false, message: "Incorrect password" });

    // Create JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // ⭐ FINAL, CORRECT COOKIE SETTINGS FOR LOCALHOST
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,      // localhost = HTTP (not HTTPS)
      sameSite: "lax",    // localhost works ONLY with lax
      path: "/",          // required so backend can read cookie
    });

    return res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};

// 🚪 Logout user
export const logout = (req, res) => {
  res.clearCookie("token", {
    secure: false,
    sameSite: "lax",
    path: "/",   // required to properly clear cookie
  });

  return res.json({
    success: true,
    message: "Logged out successfully",
  });
};

// 👤 Get current logged-in user info
export const me = async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(200).json(null);

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).select("-password");

    if (!user) return res.status(404).json(null);

    return res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      address: user.address || null,
      shopName: user.shopName || null,
      shopAddress: user.shopAddress || null,
      bankDetails: user.bankDetails || null,
    });
  } catch (error) {
    console.error("Me endpoint error:", error);
    return res.status(200).json(null);
  }
};

// ✏️ Update Profile
export const updateProfile = async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token)
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No token provided",
      });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id);

    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    const {
      name,
      email,
      address,
      shopName,
      shopAddress,
      bankDetails,
    } = req.body;

    if (name) user.name = name;
    if (email) user.email = email;

    if (user.role === "user" && address) {
      user.address = address;
    }

    if (user.role === "admin") {
      if (shopName) user.shopName = shopName;
      if (shopAddress) user.shopAddress = shopAddress;
      if (bankDetails) {
        user.bankDetails = {
          accountHolder:
            bankDetails.accountHolder || user.bankDetails?.accountHolder,
          accountNumber:
            bankDetails.accountNumber || user.bankDetails?.accountNumber,
          ifsc: bankDetails.ifsc || user.bankDetails?.ifsc,
          bankName: bankDetails.bankName || user.bankDetails?.bankName,
          upiId: bankDetails.upiId || user.bankDetails?.upiId,
        };
      }
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        address: user.address || null,
        shopName: user.shopName || null,
        shopAddress: user.shopAddress || null,
        bankDetails: user.bankDetails || null,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during profile update",
      error: error.message,
    });
  }
};
