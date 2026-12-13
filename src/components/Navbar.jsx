
// import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Show, SignUpButton, UserButton } from "@clerk/react";
import React, { useState, useContext } from "react";
import { DataContext } from "../context/DataContext";

const Navbar = ({ location, getLocation }) => {
  const { cart } = useContext(DataContext);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const [openDropdown, setOpenDropdown] = useState(false);


  // const [openDropdown, setOpenDropdown] = useState(false);

  const city =
    location?.city ||
    location?.town ||
    location?.village ||
    location?.county;

  const state = location?.state || location?.country;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-5">

        {/* Logo */}
        <Link to="/" className="text-3xl font-bold font-serif">
          <span className="text-red-500">Z</span>
          <span className="text-gray-800">epro</span>
        </Link>

        {/* Location */}
        <div className="relative hidden md:block">
          <div className="flex items-center gap-2">
            <MapPin className="text-red-500" size={23} />

            <div>
              <p className="text-xs text-gray-500">Deliver to</p>
              <p className="text-sm font-semibold">
                {city || "Add Address"}
              </p>
            </div>

            <FaCaretDown
              className="cursor-pointer text-gray-600"
              onClick={() => setOpenDropdown(!openDropdown)}
            />
          </div>

          {openDropdown && (
            <div className="absolute top-14 left-0 bg-white shadow-xl border rounded-lg p-4 w-64">
              <p className="font-semibold mb-2">
                Your Location
              </p>

              <p className="text-sm text-gray-500 mb-4">
                {city
                  ? `${city}, ${state || ""}`
                  : "Location not available"}
              </p>

              <button
                onClick={() => {
                  getLocation();
                  setOpenDropdown(false);
                }}
                className="bg-red-500 hover:bg-red-600 text-white w-full py-2 rounded-md"
              >
                Detect My Location
              </button>

              <button
                onClick={() => setOpenDropdown(false)}
                className="text-gray-500 text-sm mt-3 w-full"
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive
                    ? "text-red-500"
                    : "text-gray-700 hover:text-red-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Cart and Authentication */}
        <div className="flex items-center gap-5">

          <Link to="/cart" className="relative">
  <IoCartOutline size={30} className="text-gray-800" />

  {cartCount > 0 && (
    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
      {cartCount}
    </span>
  )}
</Link>
          <Show when="signed-out">
            <SignUpButton mode="modal">
              <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold transition">
                Sign Up
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
