import React, { useState } from "react";
import { Send } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className="bg-gray-900 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Subscribe to Our Newsletter
        </h2>

        <p className="text-gray-300 mb-8">
          Get the latest updates, offers and exclusive deals.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-white text-gray-900 placeholder:text-gray-500 px-5 py-4 rounded-lg outline-none border border-gray-300"
          />

          <button
            type="submit"
            className="bg-red-500 hover:bg-red-600 text-white px-7 py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
          >
            Subscribe
            <Send size={18} />
          </button>
        </form>

      </div>
    </section>
  );
};

export default Newsletter;
