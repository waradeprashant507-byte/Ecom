
import React from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rahul Sharma",
    role: "Verified Customer",
    review: "Amazing product quality and super fast delivery. Really happy with my purchase!",
  },
  {
    name: "Priya Patel",
    role: "Verified Customer",
    review: "Great shopping experience. Products are exactly as shown on the website.",
  },
  {
    name: "Amit Verma",
    role: "Verified Customer",
    review: "Good prices, excellent quality and easy checkout process. Highly recommended!",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 mt-3">
            Real feedback from our happy customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <div className="flex gap-1 text-yellow-500 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-600 leading-7 mb-6">
                "{item.review}"
              </p>

              <h3 className="font-bold text-gray-900">{item.name}</h3>
              <p className="text-sm text-gray-500">{item.role}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
