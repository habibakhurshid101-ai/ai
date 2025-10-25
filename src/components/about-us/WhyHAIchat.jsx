import React from "react";

const WhyHAIchat = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-6 py-16 bg-gradient-to-br from-blue-50 via-purple-50 to-white overflow-hidden">
      {/* Pattern Background */}
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/dot-grid.png')] opacity-20"></div>

      {/* Content */}
      <div className="relative z-10 text-center space-y-8 w-full">
        {/* Button (About style) */}
        <span className="inline-block bg-white text-blue-700 font-semibold px-6 py-2 rounded-full text-sm md:text-base shadow-sm border border-blue-200 tracking-wide">
          Why HAIchat?
        </span>

        {/* Certificates & Awards */}
        <h2 className="text-3xl md:text-4xl font-bold">
          <span className="text-black">Certificates & </span>
          <span className="text-blue-600">Awards</span>
        </h2>

        {/* Description */}
        <p className="text-gray-700 max-w-2xl mx-auto text-base md:text-lg">
          HAIchat's achievements reflect our commitment to quality.
        </p>

        {/* Images Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mt-10 w-full max-w-6xl mx-auto">
          <img
            src="award-1.png"
            alt="Award 1"
            className="w-full h-44 md:h-52 object-cover rounded-xl transition-transform duration-300"
          />
          <img
            src="award-2.png"
            alt="Award 2"
            className="w-full h-44 md:h-52 object-cover rounded-xl transition-transform duration-300"
          />
          <img
            src="award-3.png"
            alt="Award 3"
            className="w-full h-44 md:h-52 object-cover rounded-xl transition-transform duration-300"
          />
          <img
            src="award-4.png"
            alt="Award 4"
            className="w-full h-44 md:h-52 object-cover rounded-xl transition-transform duration-300"
          />
          <img
            src="award-5.png"
            alt="Award 5"
            className="w-full h-44 md:h-52 object-cover rounded-xl transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyHAIchat;
