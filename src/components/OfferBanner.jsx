
import React from "react";
import { Link } from "react-router-dom";

const OfferBanner = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <div className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] rounded-2xl p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">

        <div className="text-white space-y-5">

          <p className="text-red-400 font-semibold uppercase tracking-widest">
            Special Offer
          </p>

          <h2 className="text-3xl md:text-5xl font-bold">
            Upgrade Your Lifestyle
          </h2>

          <p className="text-gray-300 max-w-lg">
            Discover amazing products at unbeatable prices.
            Shop your favourite electronics and accessories today!
          </p>

          <Link
            to="/products"
            className="inline-block bg-red-500 hover:bg-red-600 text-white px-7 py-3 rounded-lg font-semibold transition"
          >
            Shop Now
          </Link>

        </div>

        <div className="text-8xl md:text-9xl">
          🎧
        </div>

      </div>
    </div>
  );
};

export default OfferBanner;
