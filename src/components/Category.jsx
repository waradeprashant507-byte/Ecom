
import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";

const Category = () => {
  const { data } = useContext(DataContext);

  const categories = [
    ...new Set(data.map((item) => item.category))
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        Shop By Category
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">

        {categories.map((category, index) => (
          <div
            key={category}
            className="bg-gray-100 rounded-xl p-5 text-center hover:bg-red-100 hover:shadow-lg transition cursor-pointer"
          >
            <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-red-500">
                {category.charAt(0).toUpperCase()}
              </span>
            </div>

            <h3 className="font-semibold capitalize text-gray-700">
              {category}
            </h3>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Category;
