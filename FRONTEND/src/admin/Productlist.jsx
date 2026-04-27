import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch products");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const res = await api.delete(`/products/${id}`);
      alert(res.data.message);
      fetchProducts();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Product List
        </h1>

        <Link
          to="/admin/addproduct"
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-xl font-semibold transition"
        >
          + Add Product
        </Link>
      </div>

      {/* Smaller Cards */}
      <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-5">
        {products.length > 0 ? (
          products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              {/* Full Image Visible */}
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain bg-white p-2"
              />

              <div className="p-4">
                <h2 className="text-lg font-bold text-gray-800">
                  {product.title}
                </h2>

                <p className="text-sm text-gray-500">
                  {product.category}
                </p>

                <p className="text-purple-600 font-bold text-lg mt-1">
                  ₹{product.price}
                </p>

                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {product.description}
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  Stock: {product.stock}
                </p>

                <div className="grid grid-cols-3 gap-2 mt-4">
                  <Link
                    to={`/productdetail/${product._id}`}
                    className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-center text-sm font-semibold"
                  >
                    View
                  </Link>

                  <Link
                    to={`/admin/products/edit/${product._id}`}
                    className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-center text-sm font-semibold"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(product._id)}
                    className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm font-semibold"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No products found
          </p>
        )}
      </div>
    </div>
  );
}