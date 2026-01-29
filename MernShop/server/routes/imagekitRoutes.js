import express from "express";
import imagekit from "../services/imagekitService.js"; // 👈 no curly braces


const router = express.Router();

router.get("/auth", (req, res) => {
  try {
    const result = imagekit.getAuthenticationParameters();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to generate ImageKit auth", error: error.message });
  }
});

export default router;
