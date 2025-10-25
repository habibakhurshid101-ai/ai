import React from "react";
import { motion } from "framer-motion";

const Updates = () => {
  return (
    <section className="w-full bg-[#F7F9FC] py-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Content (Text Section) */}
        <div className="w-full md:w-1/2 text-left order-2 md:order-1">
          {/* Styled span */}
          <span className="inline-block bg-white/40 backdrop-blur-sm text-blue-600 font-medium px-4 py-2 rounded-md mb-3 text-sm sm:text-base md:text-lg shadow-md">
            Number #1 AI CS
          </span>

          {/* Animated Heading */}
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Stay Ahead with <span className="text-blue-600">Smart Updates</span>
          </motion.h2>

          <p className="text-gray-600 text-base sm:text-lg mb-6 leading-relaxed">
            Through continuous learning, automated updates, and AI enhancements,
            HAIchat stays equipped to handle the dynamic needs of your business.
            Enjoy every interaction with chatbot, keeping you ahead in customer
            engagement.
          </p>
        </div>

        {/* Right Image (Image Section) */}
        <div className="w-full md:w-1/2 flex justify-center order-1 md:order-2">
          <img
            src="/img-2.jpg" // replace with your own image
            alt="AI Updates"
            className="rounded-2xl shadow-lg object-cover w-full h-[400px] md:h-[450px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Updates;
