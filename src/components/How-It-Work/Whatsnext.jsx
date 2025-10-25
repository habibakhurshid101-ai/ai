import React from "react";
import { featuresData } from "../../constants/index";

const Whatsnext = () => {
  return (
    <section className="w-full bg-white px-6 md:px-20 py-20">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        {/* LEFT SIDE */}
        <div className="md:w-2/3">
          {/* Small Button */}
          <button className="text-sm text-blue-500 font-medium uppercase border border-blue-300 px-4 py-1 rounded-full mb-4">
            What's Next?
          </button>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Then, Level Up Your <span className="text-blue-500">AI</span> Chatbot
          </h2>

          {/* Subtext */}
          <p className="text-gray-500 text-base md:text-lg">
            Refine chatbot intelligence through continuous learning and
            customization options.
          </p>
        </div>

        {/* RIGHT SIDE BUTTON */}
        <div className="md:w-1/3 flex md:justify-end mt-6 md:mt-0">
          <button className="bg-blue-500 text-white font-medium px-6 py-3 rounded-full hover:bg-blue-600 transition-all duration-300">
            Explore Features
          </button>
        </div>
      </div>

      {/* FEATURE CARDS */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {featuresData.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className="border-gray-200 border-2 hover:border-blue-400 rounded-2xl px-6 py-5 sm:px-8 sm:py-6 md:px-10 md:py-7 bg-white shadow-md hover:shadow-lg transition-all duration-300"
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="h-28 sm:h-32 md:h-36 w-auto mx-auto mb-4 object-contain"
            />

            {/* Divider */}
            <div className="border-t border-gray-200 mb-4 w-4/5 mx-auto"></div>

            {/* Title */}
            <h3 className="text-blue-600 font-semibold text-base sm:text-lg md:text-xl mb-1 text-center">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-xs sm:text-sm md:text-base text-center leading-snug">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Whatsnext;
