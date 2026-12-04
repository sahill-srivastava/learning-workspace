import { success } from "zod";
import Cart from "../models/Cart.js";
import Products from "../models/Products.js";
import Order from "../models/Order.js";
import mongoose from "mongoose";

//create order by cart
export const createOrderByCart = async (req, res, next) => {
    try {
        const userId = req.user._id;

        const cartItem = await Cart.findOne({ user: userId })

        if (!cartItem) {
            return res.status(404).json({
                success: false,
                message: "Cart is empty"
            })
        }

        const items = cartItem.items;

        if (!items || items.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Cart is empty"
            })
        }

        let subtotal = 0;

        const productItems = await Promise.all(
            items.map(async (i) => {

                const productId = i.product;
                const quantity = i.quantity;

                const product = await Products.findById(productId)

                if (!product || !product.isActive) {
                    throw new Error("Product is unavailable");
                }

                if (product.stock < quantity) {
                    throw new Error("Insufficient product stock");
                }

                const { _id, name, price, images } = product;

                const image = images[0];

                subtotal += price * quantity;

                return {
                    product: _id,
                    name,
                    price,
                    image,
                    quantity
                };
            })
        )


        if (!req.body) {
            return res.status(404).json({
                success: false,
                message: "Invalid data"
            })
        }

        const { shippingAddress, paymentMethod } = req.body;


        const shippingCharge = subtotal >= 1000 ? 0 : 50;


        const tax = (12 * subtotal) / 100;


        const totalAmount = subtotal + shippingCharge + tax;


        let orderStatus = "pending";

        if (paymentMethod === "COD") {
            orderStatus = "confirmed"
        }

        //saving order 
        const order = await Order.create({
            user: userId,
            items: [...productItems],
            shippingAddress,
            subtotal,
            shippingCharge,
            totalAmount,
            tax,
            paymentMethod,
            paymentStatus: "pending",
            orderStatus
        })

        //update product stock
        await Promise.all(
            productItems.map(async (p) => {
                const productId = p.product;
                const quantity = p.quantity;

                const existingProd = await Products.findById(productId)

                const updatedQuantity = existingProd.stock - quantity;

                await Products.findByIdAndUpdate(
                    productId,
                    {
                        $set: {
                            stock: updatedQuantity
                        }
                    },
                    { returnDocument: "after", runValidators: true }
                )

            })
        )


        //clear cart
        await Cart.findOneAndUpdate(
            { user: userId },
            {
                $set: {
                    items: []
                }
            }

        )

        res.status(201).json({
            success: true,
            message: "Order successfully created",
            data: order
        })

    } catch (err) {
        next(err)
    }
}

//create order directly
export const createOrderByBuyNow = async (req, res, next) => {
    try {

        const userId = req.user._id;

        if (!req.body) {
            return res.status(404).json({
                success: false,
                message: "Invalid data"
            })
        }

        const { productId, quantity, shippingAddress, paymentMethod } = req.body;

        if (!mongoose.isObjectIdOrHexString(productId)) {
            return res.status(401).json({
                success: false,
                message: "Invalid Id"
            })
        }

        const product = await Products.findById(productId);

        if (!product || !product.isActive) {
            throw new Error("Product is unavailable");
        }

        if (product.stock < quantity) {
            throw new Error("Insufficient product stock");
        }

        // console.log("product :", product)
        const { name, price, images } = product;

        const image = images[0];

        const items = [{
            product: productId,
            name,
            price,
            image,
            quantity
        }];


        const subtotal = price * quantity;

        const shippingCharge = subtotal >= 1000 ? 0 : 50;

        const tax = (12 * subtotal) / 100;

        const totalAmount = subtotal + shippingCharge + tax;

        let orderStatus = "pending";

        if (paymentMethod === "COD") {
            orderStatus = "confirmed"
        }

        // //saving order 
        const order = await Order.create({
            user: userId,
            items,
            shippingAddress,
            subtotal,
            shippingCharge,
            totalAmount,
            tax,
            paymentMethod,
            paymentStatus: "pending",
            orderStatus
        })

        // //update product stock
        const updatedQuantity = product.stock - quantity;

        await Products.findByIdAndUpdate(
            productId,
            {
                $set: {
                    stock: updatedQuantity
                }
            },
            { returnDocument: "after", runValidators: true }
        )

        res.status(201).json({
            success: true,
            message: "Order successfully created",
            data: order
        })


    } catch (err) {
        next(err)
    }
}

//get all orders
export const getAllOrders = async (req, res, next) => {
    try {
        const userId = req.user._id;

        const orders = await Order.find({
            user: userId
        })

        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data: orders
        })

    } catch (err) {
        next(err)
    }
}

//get one order
export const getSingleOrder = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const orderId = req.params.orderId;

        if (!mongoose.isObjectIdOrHexString(orderId)) {
            return res.status(401).json({
                success: false,
                message: "Invalid Id"
            })
        }

        const order = await Order.findOne({
            _id: orderId,
            user: userId
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Order found successfully",
            data: order
        })

    } catch (err) {
        next(err)
    }
}

//cancel order
export const cancelOrder = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const orderId = req.params.orderId;

        if (!mongoose.isObjectIdOrHexString(orderId)) {
            return res.status(401).json({
                success: false,
                message: "Invalid Id"
            })
        }

        const existingOrder = await Order.findOne({
            _id: orderId,
            user: userId
        });

        if (!existingOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            })
        }

        if (["shipped", "out_for_delivery", "delivered", "cancelled"].includes(existingOrder.orderStatus)) {
            return res.status(400).json({
                success: false,
                message: "This order cannot be cancelled"
            });
        }

        const order = await Order.findByIdAndUpdate(
            orderId, {
            $set: {
                orderStatus: "cancelled"
            }
        }, { returnDocument: "after", runValidators: true });


        res.status(200).json({
            success: true,
            message: "Order cancelled successfully",
            data: order
        })
    } catch (err) {
        next(err)
    }
}

//admin - get customers orders
export const getCustomerOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({});

        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data: orders
        })

    } catch (err) {
        next(err)
    }
}

//admin - get single customers order
export const getCustomerSingleOrder = async (req, res, next) => {
    try {
        const orderId = req.params.orderId;

        if (!mongoose.isObjectIdOrHexString(orderId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Order Id"
            })
        }

        const order = await Order.findById(orderId)

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data: order
        })
    } catch (err) {
        next(err)
    }
}

//admin - update order status
export const updateOrderStatus = async (req, res, next) => {
    try {
        const orderId = req.params.orderId;
        const { orderStatus } = req.body;

        if(!mongoose.isObjectIdOrHexString(orderId)){
            return res.status(400).json({
                success: false,
                message: "Invalid order id"
            })
        }

        const existingOrder = await Order.findById(orderId)

        if(!existingOrder){
             return res.status(404).json({
                success: false,
                message: "Order not found"
            })
        }

        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            {
                $set: {
                    orderStatus
                }
            }, {returnDocument: "after", runValidators: true}
        )

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            data: updatedOrder
        })

    } catch (err) {
        next(err)
    }
}