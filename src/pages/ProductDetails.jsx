
import React, { useContext, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { DataContext } from "../context/DataContext";
import { ShoppingCart, ArrowLeft } from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();
  const { data, addToCart } = useContext(DataContext);

  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const product = data.find(
    (item) => item.id === Number(id)
  );

  if (data.length === 0) {
    return <p className="text-center py-20">Loading product...</p>;
  }

  if (!product) {
    return <p className="text-center py-20">Product not found</p>;
  }

  const discount = product.discountPercentage
    ? Math.round(product.discountPercentage)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">

      <Link
        to="/products"
        className="flex items-center gap-2 text-gray-600 hover:text-red-500 mb-8"
      >
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Product Image */}
        <div className="bg-gray-100 rounded-xl p-8 flex justify-center items-center relative">

          {discount > 0 && (
            <span className="absolute top-5 left-5 bg-red-500 text-white px-3 py-1 rounded-lg">
              {discount}% OFF
            </span>
          )}

          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-96 object-contain"
          />

        </div>

        {/* Product Information */}
        <div className="space-y-5">

          <p className="text-red-500 capitalize font-semibold">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            {product.title}
          </h1>

          <p className="text-yellow-500 font-semibold">
            ⭐ {product.rating} / 5
          </p>

          <h2 className="text-3xl font-bold text-red-500">
            ${product.price}
          </h2>

          <p className="text-gray-600 leading-7">
            {product.description}
          </p>

          <p className="text-green-600 font-semibold">
            {product.stock > 0
              ? `In Stock: ${product.stock} units`
              : "Out of Stock"}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-5">

            <p className="font-semibold">Quantity:</p>

            <button
              onClick={() =>
                setQuantity(Math.max(1, quantity - 1))
              }
              className="bg-gray-200 px-4 py-2 rounded"
            >
              -
            </button>

            <span className="font-semibold">{quantity}</span>

            <button
              onClick={() =>
                setQuantity(
                  Math.min(product.stock || 1, quantity + 1)
                )
              }
              disabled={quantity >= product.stock}
              className="bg-gray-200 px-4 py-2 rounded disabled:opacity-50"
            >
              +
            </button>

          </div>

          {/* Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4">

  {/* Add to Cart */}
  <button
    onClick={() => addToCart(product, quantity)}
    disabled={!product.stock || product.stock < 1}
    className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
  >
    <ShoppingCart size={20} />
    Add To Cart
  </button>

  {/* Buy Now */}
  <button
    onClick={() => {
      addToCart(product, quantity);
      navigate("/cart");
    }}
    disabled={!product.stock || product.stock < 1}
    className="bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold"
  >
    Buy Now
  </button>

</div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
