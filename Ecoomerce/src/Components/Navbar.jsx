import React, { useContext } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaRegUserCircle } from "react-icons/fa";
import { Context } from "../GlobalContext/MyContextProvider";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { navc } = useContext(Context);

  // Hide navbar for specific routes
  const hiddenRoutes = ["/address", "/addnewaddress", "/cart", "/login", "/register"];
  if (hiddenRoutes.includes(location.pathname)) return null;

  return (
    <nav className="bg-gradient-to-r from-yellow-700 to-yellow-900 shadow-lg h-[70px] flex items-center px-6 justify-between sticky top-0 z-50">
      {/* Logo Section */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/891/891407.png"
          alt="Logo"
          className="h-12 w-12 object-contain rounded-full border-2 border-white bg-white p-1"
        />
        <span className="text-white font-bold text-2xl tracking-wide">
          J-M<span className="text-yellow-300">Store</span>
        </span>
      </div>

      {/* Center Section */}
      <div className="text-white text-lg font-semibold tracking-wide hidden md:block">
        ✨ Your One-Stop Fashion Destination ✨
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Login Button */}
        <NavLink
          to="/login"
          className="bg-white text-yellow-700 font-semibold px-4 py-2 rounded-lg hover:bg-yellow-100 transition"
        >
          Login
        </NavLink>

        {/* Register Button */}
        <NavLink
          to="/register"
          className="bg-yellow-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
        >
          Register
        </NavLink>

        {/* Cart Icon */}
        <NavLink to="/cart" className="relative">
          <div className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md hover:scale-110 transition-transform cursor-pointer relative">
            <FaShoppingCart className="w-6 h-6 text-yellow-700" />
            {navc > 0 && (
              <span className="absolute -top-1 -right-2 text-xs bg-yellow-700 text-white rounded-full px-1">
                {navc}
              </span>
            )}
          </div>
        </NavLink>

        {/* Profile Icon */}
        <div
          onClick={() => alert("User Profile Coming Soon!")}
          className="flex items-center justify-center bg-gray-200 border-2 border-gray-300 rounded-full h-12 w-12 cursor-pointer hover:scale-105 transition"
        >
          <FaRegUserCircle className="text-yellow-700 text-2xl" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
