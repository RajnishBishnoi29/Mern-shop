import express from "express";
import {
  getAllUsers,
  updateUser,
  deleteUser,
} from "../controller/userController.js";

const router = express.Router();

router.get("/", getAllUsers);          // Search + pagination
router.put("/:id", updateUser);        // Edit user
router.delete("/:id", deleteUser);     // Delete user

export default router;
