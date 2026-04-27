import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const updateNavbar = () => {
    const token = localStorage.getItem("token");
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const totalQty = cart.reduce((total, item) => {
      return total + (item.qty || 1);
    }, 0);

    setCartCount(totalQty);
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    updateNavbar();

    window.addEventListener("storage", updateNavbar);

    return () => {
      window.removeEventListener("storage", updateNavbar);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("storage"));
    navigate("/home");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white flex items-center justify-center font-bold text-xl">
            F
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Fashion Store</h1>
        </Link>

        <div className="flex items-center gap-3 md:gap-5">
          <Link
            to="/cart"
            className="relative bg-purple-100 text-purple-700 px-4 py-2 rounded-xl font-semibold hover:bg-purple-200 transition"
          >
            Cart
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold min-w-[22px] h-[22px] rounded-full flex items-center justify-center px-1">
              {cartCount}
            </span>
          </Link>

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-xl font-semibold hover:bg-red-600 transition"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl font-semibold text-gray-700 hover:text-purple-600 transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-4 py-2 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}