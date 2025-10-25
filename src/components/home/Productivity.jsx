import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const Productivity = () => {
  return (
    <section className="w-full bg-[#F7F9FC] pt-24  sm:pt-28  md:pt-32  lg:pt-40 lg:pb-16">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 px-3 sm:px-6 md:px-10">
        
        {/* Left Image */}
        <div className="flex-1 flex justify-center">
          <img
            src="/img-1.jpg"
            alt="AI Productivity"
            className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover rounded-2xl shadow-xl"
          />
        </div>

        {/* Right Content */}
        <div className="flex-1 text-left mt-10 md:mt-0">
          {/* Section Tag */}
          <span className="inline-block bg-white/40 backdrop-blur-sm text-blue-600 font-semibold px-4 py-2 sm:px-5 sm:py-3 rounded-lg mb-4 sm:mb-5 text-sm sm:text-base md:text-lg shadow-md">
            ABOUT HAICHAT
          </span>

          {/* Heading */}
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            Increase <span className="text-blue-600">Productivity</span> &{" "}
            <span className="text-blue-600">Growth</span> More
          </motion.h2>

          <p className="text-gray-700 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 leading-relaxed max-w-[550px]">
            HAIchat is an advanced AI chatbot platform that helps businesses
            automate customer support, increase efficiency, and boost engagement
            through smart, natural interactions.
          </p>

          <div className="flex flex-wrap gap-5 sm:gap-8 text-blue-700 font-medium text-sm sm:text-base md:text-lg">
            <div className="flex items-center gap-2 sm:gap-3">
              <Check className="text-blue-500 w-5 sm:w-6 h-5 sm:h-6" strokeWidth={3} /> Smart Reply
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Check className="text-blue-500 w-5 sm:w-6 h-5 sm:h-6" strokeWidth={3} /> Train Based Reply
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Productivity;
