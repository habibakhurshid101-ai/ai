import React from "react";
import { motion } from "framer-motion";
import { cards } from "../../constants/index";

const ProductChatbot = () => {
  return (
    <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 ">
      <div className="max-w-7xl mx-auto text-center">
        {/* Top Section */}
        <div className="mb-12">
          <span className="inline-block bg-white/50 text-blue-600 font-semibold px-5 py-2 rounded-full border border-blue-100 shadow-sm mb-4 text-sm sm:text-base">
            WHY HAICHAT?
          </span>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Is Not Just a <span className="text-blue-600">Chatbot</span>
          </motion.h2>

          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Discover the unique advantages of choosing HAIchat for your business.
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 border border-blue-500 rounded-2xl shadow-lg p-6 sm:p-8 text-center transition-transform duration-300 transform hover:-translate-y-2 hover:shadow-2xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl md:text-2xl font-semibold text-blue-700 mb-2 md:mb-3">
                {card.title}
              </h3>
              <p className="text-purple-600 text-base md:text-lg mb-4 md:mb-6">
                {card.subtitle}
              </p>
              <img
                src={card.imgSrc}
                alt={card.alt}
                className="mx-auto h-36 md:h-48 object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductChatbot;
