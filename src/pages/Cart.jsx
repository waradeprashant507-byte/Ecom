
import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalAmount,
  } = useContext(DataContext);

  if (cart.length === 0) {
    return (
      <div className="text-center py-24">
        <h1 className="text-3xl font-bold mb-4">
          Your Cart is Empty
        </h1>

        <Link
          to="/products"
          className="bg-red-500 text-white px-6 py-3 rounded-lg"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">

      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="space-y-5">

        {cart.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl p-5 flex flex-col md:flex-row items-center gap-6"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-28 h-28 object-contain"
            />

            <div className="flex-1">
              <h2 className="font-bold text-lg">
                {item.title}
              </h2>

              <p className="text-red-500 font-semibold mt-2">
                ${item.price}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() =>
                  updateQuantity(item.id, item.quantity - 1)
                }
                className="bg-gray-200 px-3 py-1 rounded"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  updateQuantity(item.id, item.quantity + 1)
                }
                className="bg-gray-200 px-3 py-1 rounded"
              >
                +
              </button>
            </div>

            <p className="font-bold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 font-semibold"
            >
              Remove
            </button>

          </div>
        ))}

      </div>

      <div className="text-right mt-10">
        <h2 className="text-2xl font-bold">
          Total: ${totalAmount.toFixed(2)}
        </h2>
      </div>

    </div>
  );
};

export default Cart;
