import express from "express"
import userAuth from "../middlewares/auth.middleware.js";
import { adminAuth } from "../middlewares/adminAuth.middleware.js";
import { cancelOrder, createOrderByBuyNow, createOrderByCart, getAllOrders, getCustomerOrders, getCustomerSingleOrder, getSingleOrder, updateOrderStatus } from "../controllers/order.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import orderSchema, { orderSchemaBuyNow, orderStatusSchema } from "../validators/ordersValidator.js";

const router = express.Router();

//Admin routes
router.get("/admin", userAuth, adminAuth, getCustomerOrders)
router.get("/admin/:orderId", userAuth, adminAuth, getCustomerSingleOrder)
router.patch("/admin/:orderId/status", userAuth, adminAuth, validate(orderStatusSchema), updateOrderStatus)

//User routes
router.post("/", userAuth, validate(orderSchema), createOrderByCart)
router.post("/buy-now", validate(orderSchemaBuyNow), userAuth, createOrderByBuyNow)
router.get("/my-orders", userAuth, getAllOrders)
router.get("/:orderId", userAuth, getSingleOrder)
router.patch("/:orderId/cancel", userAuth, cancelOrder)





export default router;