import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";

export default function Address() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    pincode: "",
    houseNo: "",
    area: "",
    landmark: "",
    city: "",
    state: "",
    addressType: "Home",
    isDefault: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;
    const userId = user?._id || user?.id;

    if (!token || !userId) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    if (
      !formData.fullName ||
      !formData.mobileNumber ||
      !formData.pincode ||
      !formData.houseNo ||
      !formData.area ||
      !formData.city ||
      !formData.state
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const payload = {
        user: userId,
        fullName: formData.fullName,
        mobileNumber: formData.mobileNumber,
        pincode: formData.pincode,
        houseNo: formData.houseNo,
        area: formData.area,
        landmark: formData.landmark,
        city: formData.city,
        state: formData.state,
        addressType: formData.addressType,
        isDefault: formData.isDefault,
      };

      const res = await api.post("/address/add", payload);

      localStorage.setItem("shippingAddress", JSON.stringify(res.data.address));
      alert(res.data.message || "Address saved successfully");
      navigate("/checkout");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to save address");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 pt-28 px-4 pb-10">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-8">
          <h1 className="text-3xl font-extrabold text-purple-700 text-center mb-8">
            Add Delivery Address
          </h1>

          <form onSubmit={handleSaveAddress} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              />

              <input
                type="text"
                name="mobileNumber"
                placeholder="Mobile Number"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              />

              <input
                type="text"
                name="houseNo"
                placeholder="House No / Building Name"
                value={formData.houseNo}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <input
              type="text"
              name="area"
              placeholder="Area / Street"
              value={formData.area}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="text"
              name="landmark"
              placeholder="Landmark (Optional)"
              value={formData.landmark}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
            />

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <select
              name="addressType"
              value={formData.addressType}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="Home">Home</option>
              <option value="Office">Office</option>
              <option value="Other">Other</option>
            </select>

            <label className="flex items-center gap-3 text-gray-700">
              <input
                type="checkbox"
                name="isDefault"
                checked={formData.isDefault}
                onChange={handleChange}
              />
              Set as default address
            </label>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              Save Address & Continue
            </button>
          </form>
        </div>
      </div>
    </>
  );
}