import React from "react";
import { motion } from "framer-motion";

const ProductFeatures = () => {
  return (
    <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 ">
      <div className="max-w-7xl mx-auto text-center">
        {/* Top Section */}
        <div className="mb-12">
          <span className="inline-block bg-white/50 text-blue-600 font-semibold px-5 py-2 rounded-full border border-blue-100 shadow-sm mb-4 text-sm sm:text-base">
            OUR FEATURES
          </span>

          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Good <span className="text-blue-600">Customer Experience</span> with{" "}
            Smart Features
          </motion.h2>

          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Explore features to improve customer interactions for more effective communication.
          </p>
        </div>

        {/* Image Card Section */}
        <div className="relative bg-white border border-blue-200 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 p-8 overflow-hidden">
          {/* Decorative Blur Circle */}
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-blue-200 rounded-full blur-3xl opacity-50"></div>

          {/* Dashboard Image */}
          <motion.img
            src="/hero-image-haichat.png" // replace with your actual image
            alt="HAIchat Dashboard"
            className="relative rounded-2xl border border-gray-100 mx-auto object-cover w-full max-w-4xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          />

          {/* Bottom Text */}
          <div className="mt-8 text-left sm:text-center px-2">
            <h3 className="text-blue-600 font-semibold text-lg sm:text-xl">
              Clean & Interactive Dashboard
            </h3>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Designed with excellent user experience, providing a seamless and intuitive interface
              that empowers users to manage chats with ease and clarity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;
