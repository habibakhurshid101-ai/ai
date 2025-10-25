import React from 'react';

const FeatureSection = () => {
  return (
    <div className="px-4 sm:px-6 md:px-10  py-24">
      <div className="bg-[#002c77] rounded-bl-[40px] rounded-tr-[40px] md:rounded-bl-[0] md:rounded-br-[40px] md:rounded-tr-[0] md:rounded-tl-[40px] overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-16">
          
          {/* Left Image */}
          <div className="relative rounded-xl overflow-hidden h-[400px] md:h-[500px] lg:h-[550px]">
            <img
              src="img-3.jpg" // Replace with actual image path
              alt="Developer working"
              className="w-full h-full object-cover object-center rounded-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-20 pointer-events-none"></div>
          </div>

          {/* Right Content */}
          <div className="text-white mb-4">
            <span className="bg-white/20 text-base px-6 py-2 rounded-full font-medium tracking-wide inline-block mb-6 mt-2">
              TECHNOLOGY
            </span>

            <h2 className="text-5xl lg:text-6xl font-bold leading-tight mb-8">
              The Power <span className="text-blue-400">Behind</span><br />
              <span>HAIchat</span>
            </h2>

            <p className="text-lg lg:text-xl text-white/90 mb-10 leading-relaxed">
              At HAIchat, we leverage advanced AI technologies like machine learning,
              natural language processing, and sentiment analysis to create intelligent,
              adaptive chatbots that grow with your business.
            </p>

            <button className="bg-white text-blue-600 font-semibold text-lg px-8 py-3 rounded-full hover:bg-gray-100 transition">
              Discover More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;
