import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    description: "",
    image: "",
    stock: "",
  });

  // Single product fetch
  const fetchSingleProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setFormData(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch product");
    }
  };

  useEffect(() => {
    fetchSingleProduct();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.put(`/products/${id}`, formData);

      alert(res.data.message);

      // ✅ Update ke baad Product List page par redirect
      navigate("/admin/products");

    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center mb-6">
          Edit Product
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Product Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border px-4 py-3 rounded-xl"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border px-4 py-3 rounded-xl"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border px-4 py-3 rounded-xl"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border px-4 py-3 rounded-xl"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="w-full border px-4 py-3 rounded-xl"
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            className="w-full border px-4 py-3 rounded-xl"
          />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
          >
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
}