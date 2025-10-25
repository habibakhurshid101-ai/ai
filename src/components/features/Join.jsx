import React from "react";
import { steps } from "../../constants/index";
import { motion } from "framer-motion";

const stepVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Join = () => {
  return (
    <div className="bg-blue-50 py-16 px-6 ">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-start">
        {/* Left Content */}
        <div className="flex-1">
          <button className="inline-block uppercase bg-white/40 backdrop-blur-sm text-purple-800 font-medium px-4 py-2 rounded-md mb-3 text-sm sm:text-base md:text-lg shadow-md">
           Let's Join
          </button>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            It's Time to Hire <br />
            <span className="text-blue-600">
              AI Customer
              <br />
              Services
            </span>
          </h2>
          <p className="text-gray-600 mb-6 max-w-md">
            Hiring an AI Customer services it's easy, you just need to know your
            needs and the business very well.
          </p>
          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium">
              Learn More
            </button>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full font-medium">
              Sign Up Now
            </button>
          </div>
        </div>

        {/* Right Content - Steps */}
        <div className="flex-1 space-y-6 w-full">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.3 }}
              variants={stepVariants}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(59, 130, 246, 0.3)" }} // Tailwind blue-500 shadow in rgba
              className="flex items-start gap-4 bg-white border-2 border-blue-500 rounded-xl p-4 md:p-5 shadow-sm cursor-pointer"
            >
              <div className="bg-blue-600 text-white text-lg font-bold rounded-md w-12 h-12 flex items-center justify-center">
                {step.number}
              </div>
              <div>
                <h4 className="text-blue-600 font-semibold text-lg mb-1">
                  {step.title}
                </h4>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Join;
