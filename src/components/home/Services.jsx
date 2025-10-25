import React from "react";
import { motion } from "framer-motion";
import { services } from "../../constants/index";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Services = () => {
  return (
    <section
      id="services"
      className="relative w-full min-h-[120vh] md:min-h-[130vh] bg-white flex flex-col justify-center px-6 md:px-10 pt-28 md:pt-36 pb-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto text-center mb-12 md:mb-16">
        {/* Badge */}
        <motion.span
          className="inline-block bg-white/40 backdrop-blur-sm text-blue-800 font-medium px-5 py-3 rounded-md mb-5 text-sm sm:text-base md:text-lg shadow-md"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          SPECIAL SERVICES
        </motion.span>

        {/* Headings */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight"
        >
          We Offer AI Chatbot Services for
        </motion.h2>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-blue-600 mb-4"
        >
          Any Industry
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-gray-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          Our AI Chatbot is dynamic, intelligent, and can understand the needs of your business to guide your customers effectively.
        </motion.p>
      </div>

      {/* Cards */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-7xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-blue-50 border border-transparent hover:border-blue-500 rounded-2xl shadow-md p-6 sm:p-8 text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={service.img}
                alt={service.title}
                className="mx-auto h-36 md:h-44 object-contain mb-6"
              />
              <h3 className="text-xl md:text-2xl font-semibold text-blue-600 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
