const mongoose = require("mongoose");
const Order = require("../models/Order");
const Menu = require("../models/Menu");

const DELIVERY_FEE = 50;

const createOrder = async (req, res) => {
  try {
    const {
      customer,
      items,
      orderType = "delivery",
      paymentMethod = "cod",
      notes = "",
    } = req.body;

   
    if (
      !customer ||
      typeof customer.name !== "string" ||
      typeof customer.email !== "string" ||
      typeof customer.phone !== "string" ||
      !customer.name.trim() ||
      !customer.email.trim() ||
      !customer.phone.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid customer details.",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty.",
      });
    }

    if (items.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Too many different items in one order.",
      });
    }

    if (!["delivery", "pickup"].includes(orderType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order type.",
      });
    }

    if (!["cod", "esewa", "khalti"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method.",
      });
    }

    if (
      orderType === "delivery" &&
      (
        typeof customer.address !== "string" ||
        !customer.address.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide your delivery address.",
      });
    }

    if (
      typeof notes !== "string" ||
      notes.length > 500
    ) {
      return res.status(400).json({
        success: false,
        message: "Order notes must be 500 characters or fewer.",
      });
    }

    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      if (
        !item.menuItemId ||
        !mongoose.Types.ObjectId.isValid(item.menuItemId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid menu item.",
        });
      }

      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 50
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid item quantity.",
        });
      }

      const menuItem = await Menu.findById(item.menuItemId);

      if (!menuItem || !menuItem.available) {
        return res.status(400).json({
          success: false,
          message: "One or more selected items are unavailable.",
        });
      }

      const itemTotal = menuItem.price * quantity;

      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity,
      });

      subtotal += itemTotal;
    }

    const deliveryFee =
      orderType === "delivery" ? DELIVERY_FEE : 0;

    const totalAmount = subtotal + deliveryFee;

    const order = await Order.create({
      customer: {
        name: customer.name.trim(),
        email: customer.email.trim().toLowerCase(),
        phone: customer.phone.trim(),
        address: customer.address?.trim() || "",
      },

      orderType,
      paymentMethod,
      items: orderItems,
      subtotal,
      deliveryFee,
      totalAmount,
      notes: notes.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Your order has been placed successfully.",
      data: order,
    });
  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while placing your order.",
    });
  }
};

module.exports = {
  createOrder,
};
