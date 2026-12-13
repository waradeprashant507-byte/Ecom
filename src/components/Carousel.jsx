
import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";

import SliderImport from "react-slick";
const Slider = SliderImport.default ?? SliderImport;

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Carousel = () => {
  const { data } = useContext(DataContext);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div>
      <Slider {...settings}>
        {data?.slice(0, 7)?.map((item) => (
          <div key={item.id}>
            <div className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]">
              <div className="flex gap-10 justify-center h-[600px] items-center px-4">
                <div className="space-y-6">
                  <h3 className="text-red-500 font-bold text-sm">
                    Powering Your World With The Best in Electronics
                  </h3>

                  <h1 className="text-white text-4xl font-bold">
                    {item.title}
                  </h1>

                  <p className="text-gray-300">
                    {item.description}
                  </p>
                </div>

                <div>
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-[300px] h-[300px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;
