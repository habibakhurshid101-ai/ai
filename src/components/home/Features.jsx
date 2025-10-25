import React from "react";
import { featuresData } from "../../constants/index";

const Features = () => {
  return (
    <section className="relative w-full min-h-[120vh] bg-white px-6 md:px-16 pt-28 md:pt-36 pb-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-12 md:gap-20">
        
        {/* LEFT SIDE — static content */}
        <div className="md:w-[40%] space-y-5 md:sticky md:top-24 self-start">
          <span className="inline-block bg-white/40 backdrop-blur-sm text-blue-600 font-medium px-4 py-2 rounded-md text-sm sm:text-base shadow-md">
            SMART FEATURES
          </span>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-gray-900 leading-snug">
            Good Customer <span className="text-blue-600">Experience</span> with
            Smart Features
          </h2>

          {/* Paragraph */}
          <p className="text-gray-600 text-base sm:text-lg max-w-md leading-relaxed">
            Explore features that enhance customer engagement and make
            communication smoother with advanced AI-driven tools.
          </p>
        </div>

        {/* RIGHT SIDE — feature cards */}
        <div className="md:w-[60%] lg:w-[65%] grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 ml-auto">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="border border-blue-500 rounded-2xl px-6 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10 bg-white shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <img
                src={feature.img}
                alt={feature.title}
                className="h-28 sm:h-32 md:h-36 w-auto mx-auto mb-4 object-contain"
              />

              {/* Divider */}
              <div className="border-t border-blue-300 mb-4 w-4/5 mx-auto"></div>

              {/* Title */}
              <h3 className="text-blue-600 font-semibold text-lg md:text-xl mb-1 text-center">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm md:text-base text-center leading-snug">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
