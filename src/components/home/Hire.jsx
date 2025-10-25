import React from "react";
import { steps } from "../../constants/index";
import { motion } from "framer-motion";

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Hire = () => {
  return (
    <section className="relative w-full min-h-[120vh] md:min-h-[130vh] bg-blue-50 flex items-center px-6 md:px-10  overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-12 md:gap-20 w-full">
        
        {/* Left Content */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-white/40 backdrop-blur-sm text-blue-700 font-semibold px-5 py-3 rounded-md mb-5 text-sm sm:text-base md:text-lg shadow-md">
            HOW IT WORKS
          </span>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            It's Time to Hire <br />
            <span className="text-blue-600">
              AI Customer <br /> Services
            </span>
          </h2>

          <p className="text-gray-700 text-base sm:text-lg md:text-xl mb-10 max-w-[500px] leading-relaxed">
            Hiring AI customer services is easy — just understand your needs and
            business goals, and let our smart AI handle the rest.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-800 transition shadow-md text-sm sm:text-base">
              Learn More
            </button>
            <button className="border border-blue-700 text-blue-700 px-6 py-3 rounded-full hover:bg-blue-50 transition shadow-sm text-sm sm:text-base">
              Sign Up Now
            </button>
          </div>
        </motion.div>

        {/* Right Content - Steps */}
        <motion.div
          className="flex-1 space-y-6 w-full"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              variants={stepVariants}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 10px 25px rgba(59, 130, 246, 0.25)",
              }}
              className="flex items-start gap-4 bg-white border border-blue-500 rounded-2xl p-5 md:p-6 shadow-sm cursor-pointer"
            >
              <div className="bg-blue-600 text-white text-lg font-bold rounded-md w-12 h-12 flex items-center justify-center">
                {step.number}
              </div>
              <div>
                <h4 className="text-blue-600 font-semibold text-lg mb-1">
                  {step.title}
                </h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hire;
