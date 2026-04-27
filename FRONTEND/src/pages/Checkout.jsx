import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Checkout() {
  const navigate = useNavigate();
  const [address, setAddress] = useState(null);

  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  useEffect(() => {
    const savedAddress = JSON.parse(localStorage.getItem("shippingAddress"));

    if (!savedAddress) {
      alert("Please add address first");
      navigate("/address");
      return;
    }

    setAddress(savedAddress);
  }, [navigate]);

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      return total + item.price * (item.qty || 1);
    }, 0);
  }, [cartItems]);

  const deliveryCharge = cartItems.length > 0 ? 99 : 0;
  const finalTotal = subtotal + deliveryCharge;

  const handlePlaceOrder = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    localStorage.removeItem("shippingAddress");
    window.dispatchEvent(new Event("storage"));
    navigate("/home");
  };

  if (!address) return null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 pt-28 px-4 pb-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Delivery Address
            </h2>

            <div className="bg-gray-50 rounded-2xl p-5 border">
              <p className="font-bold text-lg text-gray-800">
                {address.fullName}
              </p>
              <p className="text-gray-600 mt-2">
                {address.houseNo}, {address.area}
              </p>
              {address.landmark && (
                <p className="text-gray-600">{address.landmark}</p>
              )}
              <p className="text-gray-600">
                {address.city}, {address.state} - {address.pincode}
              </p>
              <p className="text-gray-600 mt-2">
                Mobile: {address.mobileNumber}
              </p>
              <p className="text-purple-600 font-semibold mt-2">
                {address.addressType}
              </p>
            </div>

            <button
              onClick={() => navigate("/address")}
              className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-800 px-5 py-2 rounded-xl font-semibold"
            >
              Change Address
            </button>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6 h-fit">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Order Summary
            </h2>

            {cartItems.map((item) => (
              <div
                key={item._id || item.id}
                className="flex items-center gap-3 border-b pb-3 mb-3"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
f
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Qty: {item.qty || 1}
                  </p>
                </div>

                <p className="font-semibold text-pink-600">
                  ₹{item.price * (item.qty || 1)}
                </p>
              </div>
            ))}

            <div className="space-y-3 text-gray-700 mt-4">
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
              onClick={() => navigate("/payment")}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              Continue to Payment
            </button>
          </div>
        </div>
      </div>
    </>
  );
