import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between h-14 items-center">
          <div className="flex items-center space-x-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-lg font-semibold ${
                  isActive ? "text-indigo-600" : "text-gray-800"
                }`
              }
            >
              ReactEcom
            </NavLink>

            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-3 py-2 rounded ${
                  isActive ? "underline underline-offset-4" : "hover:underline"
                }`
              }
            >
              Products
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `px-3 py-2 rounded ${
                  isActive ? "underline underline-offset-4" : "hover:underline"
                }`
              }
            >
              Cart
            </NavLink>
          </div>

          <NavLink
            to="/cart"
            className="relative inline-flex items-center px-3 py-2 border rounded-md bg-indigo-50"
          >
            🛒
            <span className="ml-2">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                {totalItems}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
