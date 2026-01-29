import express from "express";
import { requireAuth } from "../middleware/auth.js" ;
import { getCart, addToCart, clearCart } from "../controller/cartController.js"

const cartRouter = express.Router();

cartRouter.get("/:userId", requireAuth, getCart);
cartRouter.post("/:userId", requireAuth, addToCart);
cartRouter.delete("/:userId", requireAuth, clearCart);

export default cartRouter;