import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const SolutionIndustries = () => {
  return (
    <section className="w-full  py-20 px-6 ">
      <div className="max-w-7xl mx-auto text-center">
        {/* Tag */}
        <span className="inline-block text-blue-600 font-semibold px-5 py-2 rounded-full mb-4">
          MOST INDUSTRY USED
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Top Industry That <span className="text-blue-600">Loved HAIchat</span>
        </h2>

        {/* Subtitle */}
        <p className="text-gray-500 max-w-2xl mx-auto mb-12 md:mb-20">
          Our AI Chatbot is very dynamic and can understand the details for direct your customers.
        </p>

        {/* Content Box */}
        <div className="flex flex-col md:flex-row items-center gap-20  ">
          {/* Left Image */}
          <div className="w-full md:w-1/2">
            <img
              src="img-4.jpg" // replace with your image path
              alt="Customer support"
              className="w-full rounded-2xl object-cover"
            />
          </div>

          {/* Right Text */}
          <div className="w-full md:w-1/2 text-left">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              SaaS Cloud Service
            </h3>

            <p className="text-gray-500 mb-6">
              Enhance the experience for SaaS and cloud users with real-time assistance,
              user onboarding, and technical troubleshooting.
            </p>

            <h4 className="text-lg font-semibold text-gray-800 mb-3">
              Impact of Services:
            </h4>

            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-blue-600 mt-1" />
                <span className="text-gray-600">
                  Guide new users through initial setup and provide training resources.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-blue-600 mt-1" />
                <span className="text-gray-600">
                  Address common technical issues and provide troubleshooting.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-blue-600 mt-1" />
                <span className="text-gray-600">
                  Help users explore and understand features on SaaS platform.
                </span>
              </li>
            </ul>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionIndustries;
