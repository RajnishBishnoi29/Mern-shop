import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/userSlice";

function NavBar({ user }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const cartCount = items.length;

  // ✅ Logout handler
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      dispatch(logout());
      navigate("/login");
    }
  };

  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        {/* 🛍️ Brand */}
        <Link
          to="/"
          className="text-2xl font-bold text-purple-700 hover:text-purple-900 transition"
        >
          Shop
        </Link>

        {/* 🔗 Navigation Links */}
        <div className="flex items-center gap-4">
          {/* 🛒 Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-1 px-3 py-2 rounded hover:bg-gray-100 transition"
          >
            <span className="text-2xl">🛒</span>
            <span className="hidden sm:inline font-medium">Cart</span>

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* 🔐 User Links */}
          {user ? (
            <>
              {/* 👤 Profile */}
              <Link
                to="/profile"
                className="px-3 py-2 hover:bg-gray-100 rounded text-gray-700 font-medium"
              >
                {user.name ? `Hi, ${user.name.split(" ")[0]}` : "Profile"}
              </Link>

              {/* 🧑‍💼 Admin Dashboard */}
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="px-3 py-2 hover:bg-gray-100 rounded text-gray-700 font-medium"
                >
                  Admin
                </Link>
              )}

              {/* 🚪 Logout */}
              <button
                onClick={handleLogout}
                className="px-3 py-2 bg-red-50 text-red-600 font-semibold rounded hover:bg-red-100 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* 🔑 Login/Register for guests */}
              <Link
                to="/login"
                className="px-3 py-2 hover:bg-gray-100 rounded text-gray-700 font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-3 py-2 hover:bg-gray-100 rounded text-gray-700 font-medium"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
