import React from "react";
import { motion } from "framer-motion";

const WorkHero = () => {
  return (
    <div>
      <div>
        <section className="relative min-h-[100vh]  flex flex-col justify-center items-center bg-gradient-to-b from-[#F7F9FC] via-[#EEF2FF] to-[#E9E1FF] px-6 md:px-20 pt-44 md:pt-34 text-center overflow-hidden">
          {/* Content Container */}
          <div className="max-w-5xl mx-auto z-10">
            {/* Top Badge */}
            <motion.span
              className="inline-block bg-white text-blue-700 font-semibold px-6 py-2 rounded-full text-sm md:text-base shadow-sm border border-blue-200 tracking-wide"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              How It Works
            </motion.span>

            {/* Main Heading */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mt-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Discover How HAIchat Works
            </motion.h1>

            {/* Subtext */}
            <motion.p
              className="text-gray-600 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Effortlessly set up and optimize your AI chatbot in a few easy
              steps
            </motion.p>
          </div>

          {/* Optional Hero Gradient or Blob Background */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-t from-blue-200/40 via-purple-100/30 to-transparent blur-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          />
        </section>
      </div>
    </div>
  );
};

export default WorkHero;
