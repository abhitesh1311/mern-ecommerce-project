import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  const loadCartItems = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  };

  useEffect(() => {
    loadCartItems();
  }, []);

  const updateCartStorage = (updatedCart) => {
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    window.dispatchEvent(new Event("storage"));
  };

  const handleIncrease = (id) => {
    const updatedCart = cartItems.map((item) =>
      (item._id || item.id) === id
        ? { ...item, qty: (item.qty || 1) + 1 }
        : item
    );

    updateCartStorage(updatedCart);
  };

  const handleDecrease = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        (item._id || item.id) === id
          ? { ...item, qty: (item.qty || 1) - 1 }
          : item
      )
      .filter((item) => item.qty > 0);

    updateCartStorage(updatedCart);
  };

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter(
      (item) => (item._id || item.id) !== id
    );

    updateCartStorage(updatedCart);
  };

  const handleClearCart = () => {
    localStorage.removeItem("cart");
    setCartItems([]);
    window.dispatchEvent(new Event("storage"));
  };

  const handleCheckout = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first to continue checkout");
      navigate("/login");
      return;
    }

    // ✅ pehle address page pe jao
    navigate("/address");
  };

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      return total + item.price * (item.qty || 1);
    }, 0);
  }, [cartItems]);

  const deliveryCharge = cartItems.length > 0 ? 99 : 0;
  const finalTotal = subtotal + deliveryCharge;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 pt-28 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-purple-700 mb-8 text-center">
            Your Cart
          </h1>

          {cartItems.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Cart is Empty
              </h2>
              <p className="text-gray-500 mb-6">
                Add some products to your cart
              </p>

              <Link
                to="/home"
                className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item._id || item.id}
                    className="bg-white rounded-3xl shadow-lg p-4 md:p-5 flex flex-col md:flex-row gap-5"
                  >
                    <div className="w-full md:w-40 h-40 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-contain p-2"
                      />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm text-purple-600 font-semibold">
                        {item.category}
                      </p>

                      <h2 className="text-2xl font-bold text-gray-800 mt-1">
                        {item.title}
                      </h2>

                      <p className="text-pink-600 font-bold text-xl mt-2">
                        ₹{item.price}
                      </p>

                      <div className="flex items-center gap-3 mt-4">
                        <button
                          onClick={() => handleDecrease(item._id || item.id)}
                          className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-xl font-bold"
                        >
                          -
                        </button>

                        <span className="text-lg font-semibold min-w-[30px] text-center">
                          {item.qty || 1}
                        </span>

                        <button
                          onClick={() => handleIncrease(item._id || item.id)}
                          className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-xl font-bold"
                        >
                          +
                        </button>
                      </div>

                      <p className="mt-4 text-gray-700 font-medium">
                        Total: ₹{item.price * (item.qty || 1)}
                      </p>
                    </div>

                    <div className="flex md:flex-col justify-between gap-3">
                      <button
                        onClick={() => handleRemove(item._id || item.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-3xl shadow-xl p-6 h-fit">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 text-gray-700">
                  <div className="flex justify-between">
                    <span>Items</span>
                    <span>{cartItems.length}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>₹{deliveryCharge}</span>
                  </div>

                  <hr />

                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>₹{finalTotal}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
                >
                  Continue
                </button>

                <button
                  onClick={handleClearCart}
                  className="w-full mt-3 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-xl font-semibold transition"
                >
                  Clear Cart
                </button>

                <Link
                  to="/home"
                  className="block text-center mt-4 text-purple-600 font-semibold hover:underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}