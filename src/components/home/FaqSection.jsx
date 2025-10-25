import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { faqs } from "../../constants/index"

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="px-4 sm:px-6 md:px-10  py-20 bg-[#f9fafb]">
      {/* Header */}
      <div className="text-center mb-10">
        <span className="inline-block bg-white/40 backdrop-blur-sm text-blue-500 font-semibold uppercase tracking-wide px-5 py-2 rounded-md mb-4 text-sm sm:text-base md:text-lg shadow-md">
          FAQ
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Frequently Asked <br />
          <span className="text-blue-500">Questions</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base">
          Dive in to find quick answers and insights about how we can help your business.
        </p>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {/* Left Chat Card */}
        <div className="bg-blue-600 text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between h-full">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">
              Didn’t Find the Answer?
            </h3>
            <p className="text-sm sm:text-base mb-6 leading-relaxed">
              Chat our 24/7 AI Customer Service. You can experience our chatbot AI services.
            </p>
          </div>
          <img
            src="bot-ai.png" // Replace with your actual path
            alt="AI Bot"
            className="w-28 sm:w-32 md:w-36 mx-auto mb-6"
          />
          <button className="bg-white text-blue-600 font-semibold text-sm px-6 py-2 rounded-full hover:bg-gray-100 transition w-fit mx-auto">
            Start Chat Now
          </button>
        </div>

        {/* Right FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm cursor-pointer transition hover:shadow-md"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <h4 className="font-medium text-gray-800 text-base sm:text-lg">
                  {faq.question}
                </h4>
                <FiChevronDown
                  className={`text-xl transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              {openIndex === index && (
                <p className="mt-3 text-sm text-gray-600">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
