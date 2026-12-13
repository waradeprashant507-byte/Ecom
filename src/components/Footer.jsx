
import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">

      <div className="max-w-7xl mx-auto px-4 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo and About */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-red-500">Z</span>epro
            </h2>

            <p className="text-gray-400 leading-7">
              Your one-stop destination for quality products
              and amazing shopping experiences.
            </p>

           <div className="flex gap-4 mt-5">
          <FaFacebook size={22} className="cursor-pointer hover:text-red-500" />
          <FaInstagram size={22} className="cursor-pointer hover:text-red-500" />
          <FaTwitter size={22} className="cursor-pointer hover:text-red-500" />
          </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5">Quick Links</h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <Link to="/" className="hover:text-white">Home</Link>
              <Link to="/products" className="hover:text-white">Products</Link>
              <Link to="/about" className="hover:text-white">About Us</Link>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </div>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-bold text-lg mb-5">Customer Support</h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <p>Help Center</p>
              <p>Shipping Information</p>
              <p>Returns & Refunds</p>
              <p>Privacy Policy</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5">Contact Us</h3>

            <div className="flex flex-col gap-4 text-gray-400">
              <p className="flex items-center gap-2">
                <Mail size={18} /> support@zepro.com
              </p>

              <p className="flex items-center gap-2">
                <Phone size={18} /> +91 9876543210
              </p>

              <p className="flex items-center gap-2">
                <MapPin size={18} /> India
              </p>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          <p>
            © {new Date().getFullYear()} Zepro. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
