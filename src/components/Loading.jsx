
import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col justify-center items-center py-16">
      <div className="w-12 h-12 border-4 border-gray-300 border-t-red-500 rounded-full animate-spin"></div>

      <p className="text-gray-600 font-semibold mt-4">
        Loading products...
      </p>
    </div>
  );
};

export default Loading;
