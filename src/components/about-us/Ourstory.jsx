import React from "react";

const Ourstory = () => {
  return (
    <div>
      <section className="flex flex-col md:flex-row items-center justify-between min-h-screen px-8 md:px-16 bg-gradient-to-r from-blue-50 via-purple-50 to-white">
        {/* Left Side - Text */}
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-4xl font-bold ">Our Story</h2>
          <p className="text-gray-700 leading-relaxed">
            Founded in 2020 in Jakarta, HAIchat was developed to simplify
            customer communication. Recognizing the need for intelligent
            chatbots, our founders aimed to create a solution that learns from
            interactions. Today, HAIchat is a trusted partner for businesses,
            enhancing customer experiences across various industries.
          </p>
        </div>

        {/* Right Side - Image */}
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <img
            src="img-25.jpg"
            alt="Our Story"
            className="w-80 md:w-[450px] rounded-2xl shadow-lg"
          />
        </div>
      </section>
    </div>
  );
};

export default Ourstory;
