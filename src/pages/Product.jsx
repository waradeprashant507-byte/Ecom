import React, { useContext, useState } from "react";
import { DataContext } from "../context/DataContext";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

const Product = () => {
  const { data, addToCart } = useContext(DataContext);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
   const [maxPrice, setMaxPrice] = useState(2000);

  // Get all unique categories
  const categories = [
    "all",
    ...new Set(data.map((item) => item.category)),
  ];

  // Search and category filtering
  const filteredProducts = data
  .filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      item.category === selectedCategory;

    const matchesPrice = item.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  })
  .sort((a, b) => {
    if (sortOrder === "low-high") {
      return a.price - b.price;
    }

    if (sortOrder === "high-low") {
      return b.price - a.price;
    }

    return 0;
  });
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        All Products
      </h1>

      {/* Search and Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-red-500"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-red-500 capitalize"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "all"
                ? "All Categories"
                : category}
            </option>
          ))}
        </select>
        <select
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
  className="w-full border border-gray-300 rounded-lg px-4 py-3"
>
  <option value="default">Default Sorting</option>
  <option value="low-high">Price: Low to High</option>
  <option value="high-low">Price: High to Low</option>
</select>
        <div className="mb-8">
  <label className="font-semibold">
    Maximum Price: ${maxPrice}
  </label>

  <input
    type="range"
    min="0"
    max="2000"
    step="50"
    value={maxPrice}
    onChange={(e) => setMaxPrice(Number(e.target.value))}
    className="w-full mt-3 accent-red-500"
  />
</div>

      </div>

      {/* Product Count */}
      <p className="text-gray-500 mb-5">
        Showing {filteredProducts.length} products
      </p>

      {/* Products */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {filteredProducts.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl p-4 hover:shadow-xl transition"
          >

            <Link to={`/products/${item.id}`}>
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-48 object-contain mb-4"
              />

              <h2 className="font-semibold text-gray-800 line-clamp-1">
                {item.title}
              </h2>

              <p className="text-gray-500 text-sm capitalize mt-1">
                {item.category}
              </p>

              <p className="text-red-500 font-bold text-xl mt-3">
                ${item.price}
              </p>
            </Link>

            {/* Add to Cart */}
            <button
              onClick={() => addToCart(item, 1)}
              className="bg-red-500 hover:bg-red-600 text-white w-full py-2 rounded-lg mt-4 flex justify-center items-center gap-2"
            >
              <ShoppingCart size={18} />
              Add To Cart
            </button>

          </div>
        ))}

      </div>

      {/* No Products */}
      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 mt-12 text-lg">
          No products found!
        </p>
      )}

    </div>
  );
};

export default Product;
