import React from "react";

const ChallengeSection = () => {
  return (
    <section className="w-full bg-white px-6 md:px-20 py-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {/* LEFT SIDE */}
        <div className="w-full md:w-1/2">
          {/* Small Circle Button */}
          <button className="inline-flex items-center justify-center px-6 py-2 bg-blue-100 text-blue-600 font-semibold rounded-full shadow-sm mb-6">
            Challenge
          </button>

          {/* Headings */}
          <h2 className="text-3xl md:text-4xl font-bold text-black leading-snug">
            Meeting The Demands of
          </h2>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
            Modern Consumers
          </h2>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2">
          <p className="text-gray-600 text-base leading-relaxed">
            Customer service is at the heart of any business, yet many organizations face
            significant challenges in maintaining high-quality, fast, and efficient support.
            This will create a complex environment for traditional customer support teams.
          </p>
        </div>
      </div>

      {/* IMAGE BELOW */}
      <div className="max-w-6xl mx-auto mt-12">
        <img
          src="img-11.jpg" // replace with your actual image
          alt="Customer Service"
          className="w-full rounded-2xl object-cover shadow-md"
        />
      </div>
    </section>
  );
};

export default ChallengeSection;
