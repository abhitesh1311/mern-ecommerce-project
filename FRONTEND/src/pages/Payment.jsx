import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";

export default function Payment() {
  const navigate = useNavigate();

  const [address, setAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);

  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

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

  const handlePayment = async () => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user?._id || user?.id;

    if (!token || !userId) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    if (!address) {
      alert("Please add address first");
      navigate("/address");
      return;
    }

    if (cartItems.length === 0) {
      alert("Cart is empty");
      navigate("/home");
      return;
    }

    try {
      setLoading(true);

      const orderPayload = {
        user: userId,
        items: cartItems.map((item) => ({
          product: item._id || item.id,
          title: item.title,
          image: item.image,
          price: item.price,
          qty: item.qty || 1,
        })),
        shippingAddress: {
          fullName: address.fullName,
          mobileNumber: address.mobileNumber,
          pincode: address.pincode,
          houseNo: address.houseNo,
          area: address.area,
          landmark: address.landmark,
          city: address.city,
          state: address.state,
          addressType: address.addressType,
        },
        paymentMethod,
        itemsPrice: subtotal,
        deliveryCharge,
        totalPrice: finalTotal,
      };

      const res = await api.post("/orders/create", orderPayload);

      alert(res.data.message || `Payment successful with ${paymentMethod}`);

      localStorage.removeItem("cart");
      localStorage.removeItem("shippingAddress");
      window.dispatchEvent(new Event("storage"));

      navigate("/home");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (!address) return null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 pt-28 px-4 pb-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Address */}
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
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

            {/* Payment Method */}
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Select Payment Method
              </h2>

              <div className="space-y-4">
                <label className="flex items-center gap-3 bg-gray-50 border rounded-2xl px-4 py-4 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    checked={paymentMethod === "UPI"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="font-medium text-gray-800">UPI</span>
                </label>

                <label className="flex items-center gap-3 bg-gray-50 border rounded-2xl px-4 py-4 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Debit Card"
                    checked={paymentMethod === "Debit Card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="font-medium text-gray-800">Debit Card</span>
                </label>

                <label className="flex items-center gap-3 bg-gray-50 border rounded-2xl px-4 py-4 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Credit Card"
                    checked={paymentMethod === "Credit Card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="font-medium text-gray-800">Credit Card</span>
                </label>

                <label className="flex items-center gap-3 bg-gray-50 border rounded-2xl px-4 py-4 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={paymentMethod === "Cash on Delivery"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="font-medium text-gray-800">
                    Cash on Delivery
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-3xl shadow-xl p-6 h-fit">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Payment Summary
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
              onClick={handlePayment}
              disabled={loading}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? "Processing..." : "Pay Now"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}