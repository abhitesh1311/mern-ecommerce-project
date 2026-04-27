import Cart from "../model/cart.js";
import Product from "../model/product.js";


// Add to Cart
export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    // check product exists
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // check if already in cart
    const existingCart = await Cart.findOne({
      userId,
      productId,
    });

    if (existingCart) {
      existingCart.quantity += quantity || 1;
      existingCart.totalPrice =
        existingCart.quantity * existingCart.price;

      await existingCart.save();

      return res.status(200).json({
        message: "Cart updated successfully",
        cart: existingCart,
      });
    }

    // create new cart item
    const cart = await Cart.create({
      userId,
      productId,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: quantity || 1,
      totalPrice: product.price * (quantity || 1),
    });

    res.status(201).json({
      message: "Product added to cart",
      cart,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};


// Get User Cart
export const getCartItems = async (req, res) => {
  try {
    const { userId } = req.params;

    const cartItems = await Cart.find({ userId });

    res.status(200).json(cartItems);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};


// Remove Single Cart Item
export const removeCartItem = async (req, res) => {
  try {
    const { id } = req.params;

    const cartItem = await Cart.findByIdAndDelete(id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      message: "Item removed from cart",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};


// Clear Full Cart
export const clearCart = async (req, res) => {
  try {
    const { userId } = req.params;

    await Cart.deleteMany({ userId });

    res.status(200).json({
      message: "Cart cleared successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
}; 