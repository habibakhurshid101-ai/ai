import React from "react";
import { motion } from "framer-motion";
import { logos } from "../../constants";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-end bg-gradient-to-b from-[#AED6CF] via-[#91ADC8] to-[#c5cfe9] px-4 md:px-10 pt-52 md:pt-64 overflow-hidden">
      
      {/* Bottom Container */}
      <div className="max-w-7xl w-full flex flex-col md:flex-row justify-between items-end gap-10 pb-10 mx-auto z-10">
        
        {/* Left Content */}
        <motion.div
          className="flex flex-col items-start text-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.span
            className="inline-block bg-white/40 backdrop-blur-sm text-purple-800 font-medium px-4 py-1.5 rounded-md mb-2 text-sm sm:text-base md:text-lg shadow-md"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            AI CHATBOT
          </motion.span>

          <motion.h1
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight max-w-[95%]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Let's Hire Your Chatbot{" "}
            <span className="text-[#4C3BCF]">AI Customer Service</span>
          </motion.h1>
        </motion.div>

        {/* Right Content */}
        <motion.div
          className="flex flex-col items-end text-right"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.p
            className="text-gray-700 text-sm sm:text-base md:text-lg max-w-[20rem] sm:max-w-md md:max-w-[38rem] lg:max-w-[44rem] mb-6 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            HAIchat delivers smart, 24/7 AI chatbot solutions to elevate
            customer experiences and streamline operations. Our intelligent
            systems are built to optimize communication, boost engagement, and
            automate routine tasks efficiently.
          </motion.p>

          <div className="flex justify-end gap-3 flex-wrap">
            <button className="bg-blue-700 text-white px-5 py-2.5 rounded-full hover:bg-blue-800 transition shadow-md text-sm sm:text-base">
              Learn More
            </button>
            <button className="border border-blue-700 text-blue-700 px-5 py-2.5 rounded-full hover:bg-blue-50 transition shadow-sm text-sm sm:text-base">
              Start Free Trial
            </button>
          </div>
        </motion.div>
      </div>

      {/* Hero Image */}
      <motion.div
        className="w-full flex justify-center mt-10 z-0"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img
          src="/hero-image-haichat.png"
          alt="AI Chatbot Illustration"
          className="w-full max-h-[800px] object-cover rounded-t-3xl shadow-xl"
        />
      </motion.div>

      {/* Trusted Brands Section */}
      <div className="py-8 mt-10 rounded-t-3xl">
        <h3 className="text-center text-gray-800 text-lg md:text-xl font-medium mb-6">
          Trusted by{" "}
          <span className="text-blue-600 font-semibold">20+ Top Brands</span>
        </h3>

        <div className="overflow-hidden relative w-full">
          <motion.div
            className="flex items-center gap-14"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 25,
            }}
          >
            {[...(logos || []), ...(logos || [])].map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt={`Brand logo ${index + 1}`}
                className="h-10 md:h-14 object-contain opacity-80 hover:opacity-100 transition"
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
