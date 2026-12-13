
import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

const ProductSection = () => {
  const { data, addToCart } = useContext(DataContext);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Popular Products
        </h2>

        <Link
          to="/products"
          className="text-red-500 font-semibold hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {data?.slice(0, 8).map((item) => (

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

              <h3 className="font-semibold text-gray-800 line-clamp-1">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm capitalize mt-1">
                {item.category}
              </p>

              <p className="text-red-500 font-bold text-xl mt-3">
                ${item.price}
              </p>
            </Link>

           <button
          onClick={() => addToCart(item, 1)}
         className="bg-red-500 hover:bg-red-600 text-white w-full py-2 rounded-lg mt-4"
          >
  Add To Cart
</button>

          </div>

        ))}

      </div>
    </div>
  );
};

export default ProductSection;
