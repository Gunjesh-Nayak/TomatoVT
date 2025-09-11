import userModel from '../models/userModel.js';

// Add to user cart
const addToCart = async (req, res) => {
  try {
    const userData = await userModel.findById(req.user.id);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let cartData = userData.cartData || {};

    if (!cartData[req.body.itemId]) {
      cartData[req.body.itemId] = 1;
    } else {
      cartData[req.body.itemId] += 1;
    }

    await userModel.findByIdAndUpdate(req.user.id, { cartData });

    res.json({
      success: true,
      message: "Item added to cart successfully",
      cartData
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error in adding to cart",
      error: error.message
    });
  }
};

// Remove item from user cart
const removeFromCart = async (req, res) => {
  try {
    const userData = await userModel.findById(req.user.id);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let cartData = userData.cartData || {};

    if (cartData[req.body.itemId] && cartData[req.body.itemId] > 0) {
      cartData[req.body.itemId] -= 1;

      // Remove item completely if quantity is 0
      if (cartData[req.body.itemId] === 0) {
        delete cartData[req.body.itemId];
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "Item not found in cart or already at 0 quantity"
      });
    }

    await userModel.findByIdAndUpdate(req.user.id, { cartData });

    res.json({
      success: true,
      message: "Item removed from cart successfully",
      cartData
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error in removing from cart",
      error: error.message
    });
  }
};

// Fetch user cart data
const getCart = async (req, res) => {
  try {
    const userData = await userModel.findById(req.user.id);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartData = userData.cartData || {};

    res.json({
      success: true,
      message: "User cart fetched successfully",
      cartData
    });

  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({
      success: false,
      message: "Error in fetching user cart",
      error: error.message
    });
  }
};

export { addToCart, removeFromCart, getCart };
