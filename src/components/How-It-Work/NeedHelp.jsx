import React from "react";

const NeedHelp = () => {
  return (
    <section className="px-6 md:px-20 py-20 bg-[#f9fafb]">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-blue-600 text-white rounded-2xl p-10 md:p-16 shadow-lg">
        
        {/* LEFT CONTENT */}
        <div className="md:w-2/3">
          <span className="inline-block bg-white/30 text-blue-100 font-semibold uppercase tracking-wide px-4 py-1 rounded-full mb-4 text-sm">
            Need Help?
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Didn't Find the Answer?
          </h2>

          <p className="text-white/90 text-base md:text-lg mb-6 leading-relaxed">
            Chat with our 24/7 AI Customer Service. You can experience our
            intelligent chatbot in action and get your questions answered instantly.
          </p>

          <button className="bg-white text-blue-600 font-semibold text-sm md:text-base px-6 py-3 rounded-full hover:bg-gray-100 transition">
            Start Chat Now
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/3 flex justify-center">
          <img
            src="bot-ai.png" 
            alt="AI Chatbot Illustration"
            className="w-40 sm:w-48 md:w-60"
          />
        </div>
      </div>
    </section>
  );
};

export default NeedHelp;
