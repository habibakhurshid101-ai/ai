import React from 'react';
import { cards } from '../../constants';

const Aicards = () => {
  return (
    <div className="w-full bg-white px-4 md:px-12  md:py-10">
      <div className="max-w-7xl mx-auto">
        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-blue-500 rounded-2xl shadow-lg p-6 sm:p-8 text-center transition-transform duration-300 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-blue-700 mb-3 md:mb-4">
                {card.title}
              </h3>
              <p className="text-purple-600 text-base md:text-lg mb-5 md:mb-7">
                {card.subtitle}
              </p>
              <img
                src={card.imgSrc}
                alt={card.alt}
                className="mx-auto h-36 md:h-48 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Aicards;
