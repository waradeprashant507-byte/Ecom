import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import BackToTop from "./components/BackToTop";
import Product from "./pages/Product";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import axios from "axios";

const App = () => {
  const [location, setLocation] = useState();

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        console.log(latitude, longitude);

        const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

        try {
          const response = await axios.get(url);
          const exactLocation = response.data.address;

          setLocation(exactLocation);
          console.log(exactLocation);
        } catch (error) {
          console.log("API Error:", error);
        }
      },
      (error) => {
        console.log("Location Error:", error.message);
      }
    );
  };

  useEffect(() => {
    getLocation();
  }, []);

  return (

     
    <BrowserRouter>
    <h1>Hello GitHub!</h1>
      <Navbar location={location} getLocation={getLocation} />
       <BackToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>

      <Footer/>
    </BrowserRouter>
  );
};

export default App;
