import express from "express";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { createMyOrder, myOrder, allOrders } from "../controller/orderController.js";

const orderRouter = express.Router();

orderRouter.post("/", requireAuth, createMyOrder);
orderRouter.get("/mine", requireAuth, myOrder);
orderRouter.get("/", requireAuth, requireAdmin, allOrders); // 👈 admin only

export default orderRouter ;