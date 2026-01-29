import mongoose from "mongoose";

// 🏦 Subschema for Admin Banking Details
const bankDetailsSchema = new mongoose.Schema({
  accountHolder: { type: String, trim: true },
  accountNumber: { type: String, trim: true },
  ifsc: { type: String, trim: true },
  bankName: { type: String, trim: true },
  upiId: { type: String, trim: true },
});

// 👤 Main User Schema
const userSchema = new mongoose.Schema(
  {
    // 🧾 Common fields
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },

    // 🏠 For Users only
    address: {
      type: String,
      required: function () {
        return this.role === "user";
      },
      trim: true,
    },

    // 🏪 For Admins only
    shopName: {
      type: String,
      required: function () {
        return this.role === "admin";
      },
      trim: true,
    },
    shopAddress: {
      type: String,
      required: function () {
        return this.role === "admin";
      },
      trim: true,
    },
    bankDetails: {
      type: bankDetailsSchema,
      required: function () {
        return this.role === "admin";
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
