import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import mongoose from "mongoose";



export const addToCart = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const requestedQuantity = quantity ?? 1;

    // Validation
    if (!product || !mongoose.Types.ObjectId.isValid(product)) {
      return res.status(400).json({
        success: false,
        message: "Product is required.",
      });
    }

    if (!Number.isInteger(requestedQuantity) || requestedQuantity < 1 || requestedQuantity > 99) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a whole number between 1 and 99.",
      });
    }

    // Check Product Exists
    const existingProduct = await Product.findById(product);

    if (!existingProduct || existingProduct.status !== "active") {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    // Check Existing Cart Item
    const existingCartItem = await Cart.findOne({
      user: req.user._id,
      product,
    });

    if (existingCartItem) {
      const nextQuantity = existingCartItem.quantity + requestedQuantity;
      if (nextQuantity > existingProduct.stock) {
        return res.status(400).json({
          success: false,
          message: "Requested quantity exceeds available stock.",
        });
      }

      existingCartItem.quantity = nextQuantity;

      await existingCartItem.save();

      return res.status(200).json({
        success: true,
        message: "Cart updated successfully.",
        data: existingCartItem,
      });
    }

    if (requestedQuantity > existingProduct.stock) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity exceeds available stock.",
      });
    }

    // Create Cart Item
    const cart = await Cart.create({
      user: req.user._id,
      product,
      quantity: requestedQuantity,
      price: existingProduct.price,
    });

    return res.status(201).json({
      success: true,
      message: "Product added to cart successfully.",
      data: cart,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const getUserCart = async (req, res) => {
  try {
    const cartItems = await Cart.find({
      user: req.user._id,
    })
      .populate({
        path: "product",
        populate: [
          {
            path: "brand",
            select: "name",
          },
          {
            path: "category",
            select: "name",
          },
        ],
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Cart fetched successfully.",
      totalItems: cartItems.length,
      data: cartItems,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const updateCartQuantity = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    // Validation
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a whole number between 1 and 99.",
      });
    }

    const cartItem = await Cart.findOne({ _id: id, user: req.user._id }).populate("product");
    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found.",
      });
    }

    if (!cartItem.product || cartItem.product.status !== "active" || quantity > cartItem.product.stock) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity exceeds available stock.",
      });
    }

    const updatedCart = await Cart.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id,
      },
      {
        quantity,
      },
      {
        new: true,
        runValidators: true,
      }
    ).populate("product");

    if (!updatedCart) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cart updated successfully.",
      data: updatedCart,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};



export const removeCartItem = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCartItem = await Cart.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!deletedCartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cart item removed successfully.",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const clearCart = async (req, res) => {
  try {
    await Cart.deleteMany({
      user: req.user._id,
    });

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully.",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
