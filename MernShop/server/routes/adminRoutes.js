import express from "express";
import { dashboardStats } from "../controller/adminController.js";

const router = express.Router();

router.get("/dashboard", dashboardStats);

export default router;
