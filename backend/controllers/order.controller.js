import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import Address from "../models/address.model.js";
import mongoose from "mongoose";


export const placeOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    // Validation
    const validPaymentMethods = ["UPI", "Card", "Net Banking", "Cash on Delivery"];
    if (
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 50 ||
      !shippingAddress ||
      !mongoose.Types.ObjectId.isValid(shippingAddress) ||
      !validPaymentMethods.includes(paymentMethod)
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid address, payment method, and order items are required.",
      });
    }

    const quantities = new Map();
    for (const item of items) {
      if (
        !item?.product ||
        !mongoose.Types.ObjectId.isValid(item.product) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99
      ) {
        return res.status(400).json({
          success: false,
          message: "Each item must have a valid product and quantity between 1 and 99.",
        });
      }

      const productId = String(item.product);
      const nextQuantity = (quantities.get(productId) || 0) + item.quantity;
      if (nextQuantity > 99) {
        return res.status(400).json({
          success: false,
          message: "An item quantity cannot exceed 99.",
        });
      }
      quantities.set(productId, nextQuantity);
    }

    // Check Address Exists
    const address = await Address.findOne({
      _id: shippingAddress,
      user: req.user._id,
    });

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found.",
      });
    }

    const products = await Product.find({
      _id: { $in: [...quantities.keys()] },
      status: "active",
    });

    if (products.length !== quantities.size) {
      return res.status(404).json({
        success: false,
        message: "One or more products are unavailable.",
      });
    }

    const orderItems = [];
    let subtotal = 0;
    for (const product of products) {
      const quantity = quantities.get(String(product._id));
      if (quantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `${product.name} does not have enough stock available.`,
        });
      }

      subtotal += product.price * quantity;
      orderItems.push({ product: product._id, quantity, price: product.price });
    }

    subtotal = Math.round(subtotal * 100) / 100;

    const shippingCharge = 100;

    const tax = Math.round(subtotal * 0.18 * 100) / 100;

    const totalAmount =
      subtotal + shippingCharge + tax;

    // Create Order
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      subtotal,
      shippingCharge,
      tax,
      totalAmount,
      paymentMethod,
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      data: order,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    })
      .populate("items.product")
      .populate("shippingAddress")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Orders fetched successfully.",
      totalOrders: orders.length,
      data: orders,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({
      _id: id,
      user: req.user._id,
    })
      .populate("items.product")
      .populate("shippingAddress");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order fetched successfully.",
      data: order,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    // Prevent cancelling delivered order
    if (order.orderStatus === "Delivered") {
      return res.status(400).json({
        success: false,
        message: "Delivered order cannot be cancelled.",
      });
    }

    // Prevent cancelling already cancelled order
    if (order.orderStatus === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Order is already cancelled.",
      });
    }

    if (order.paymentStatus === "Paid") {
      return res.status(409).json({
        success: false,
        message: "Paid orders must be refunded before cancellation.",
      });
    }

    order.orderStatus = "Cancelled";

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully.",
      data: order,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus } = req.body;

    // Valid Statuses
    const validStatuses = [
      "Pending",
      "Confirmed",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status.",
      });
    }

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    order.orderStatus = orderStatus;

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully.",
      data: order,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
