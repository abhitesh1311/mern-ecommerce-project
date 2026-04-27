import React, { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const categories = [
    "All",
    "Shirt",
    "T-Shirt",
    "Jeans",
    "Jacket",
    "Hoodie",
    "Kurta",
    "Dress",
    "Sweater",
  ];

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.title?.toLowerCase().includes(search.toLowerCase()) ||
        product.category?.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const handleAddToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(
      (item) => item._id === product._id
    );

    if (existingProduct) {
      cart = cart.map((item) =>
        item._id === product._id
          ? { ...item, qty: (item.qty || 1) + 1 }
          : item
      );
    } else {
      cart.push({
        ...product,
        qty: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage"));
    
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 pt-28 px-4 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-extrabold text-purple-700">
              🛍 Fashion Store
            </h1>
            <p className="text-gray-600 mt-2 text-lg">
              Find your perfect outfit with style
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6 mb-10">
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="🔍 Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="md:col-span-2 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
              >
                {categories.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-3 mt-5">
              {categories.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setCategory(item)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                    category === item
                      ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                      : "bg-gray-200 hover:bg-purple-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <p className="text-center text-lg font-semibold">Loading...</p>
          ) : filteredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
                >
                  <div className="h-64 bg-gray-100 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full object-contain p-3"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-sm text-purple-600 font-semibold">
                      {product.category}
                    </p>

                    <h2 className="text-lg font-bold text-gray-800 mt-1">
                      {product.title}
                    </h2>

                    <p className="text-xl font-bold text-pink-600 mt-2">
                      ₹{product.price}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <Link
                        to={`/productdetail/${product._id}`}
                        className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-xl font-semibold text-center hover:opacity-90"
                      >
                        View Details
                      </Link>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-2 rounded-xl font-semibold hover:opacity-90"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center bg-white p-10 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold">No Products Found 😢</h2>
            </div>
          )}
        </div>
      </div>
    </>
  );
}