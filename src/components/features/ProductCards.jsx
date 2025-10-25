import React from "react";
import { featuresData } from "../../constants/index";

const ProductCards = () => {
  // Pick only the first 6 cards
  const selectedFeatures = featuresData.slice(0, 6);

  return (
    <section className="w-full bg-white mb-20 px-6 md:px-16 ">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
       

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {selectedFeatures.map((feature, index) => (
            <div
              key={index}
              className="border border-blue-500 hover:border-blue-400 rounded-2xl px-8 py-6 md:px-10 md:py-8 bg-white shadow-md hover:shadow-lg transition-all duration-300 text-center"
            >
              {/* Image */}
              <img
                src={feature.img}
                alt={feature.title}
                className="h-32 md:h-36 w-auto mx-auto mb-4 object-contain"
              />

              {/* Divider */}
              <div className="border-t border-gray-200 mb-4 w-4/5 mx-auto"></div>

              {/* Title */}
              <h3 className="text-blue-600 font-semibold text-lg md:text-xl mb-1">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm md:text-base leading-snug">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCards;
