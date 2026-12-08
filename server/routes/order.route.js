import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { addOrder, cancelOrder, deleteOrderItem, getOrder, updateQuantity } from "../controllers/order.controller.js";

const router = express.Router();

router.get("/", protectRoute, getOrder);
router.post("/:productId", protectRoute, addOrder);
router.put("/:orderId/:orderItemId", protectRoute, updateQuantity);
router.delete("/:orderId/:orderItemId", protectRoute, deleteOrderItem);
router.delete("/cancel-order/:orderId", protectRoute, cancelOrder);
// router.post("/", protectRoute, placeOrder);

export default router;
