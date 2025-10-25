import React from "react";
import { Link } from "react-router-dom";

const FindIndustry = () => {
  const industries = [
    {
      title: "E-Commerce Solutions",
      desc: "Smart Assistance for eCommerce Growth: Increase conversions and enhance customer loyalty effortlessly.",
      img: "img-5.jpg",
    },
    {
      title: "Education Solution",
      desc: "Transforming Learning Through AI: Engage your students and support educators effortlessly.",
      img: "img-6.jpg",
    },
    {
      title: "Healthcare Solution",
      desc: "Empower Patient Experience: Simplify access to healthcare and improve patient satisfaction.",
      img: "img-7.jpg",
    },
    {
      title: "Finance Solution",
      desc: "Effortless Financial Assistance: AI that enhances financial services with secure and reliable support.",
      img: "img-8.jpg",
    },
    {
      title: "Travel & Hospitality Solution",
      desc: "Elevate Guest Experience: 24/7 tour & travel assistance for an unforgettable journey.",
      img: "img-9.jpg",
    },
    {
      title: "Retail Solution",
      desc: "Boost in-store and Online Engagement: Bridge digital and physical shopping experiences with smart AI.",
      img: "img-10.jpg",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Tag */}
        <span className="inline-block text-blue-600 font-semibold bg-blue-50 px-5 py-2 rounded-full mb-4">
          FIND INDUSTRY
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Find a Solution for <span className="text-blue-600">Your Industry</span>
        </h2>

        {/* Subtitle */}
        <p className="text-gray-500 max-w-2xl mx-auto mb-12">
          See how HAIchat services can give solutions designed to meet your industry's unique needs.
        </p>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((item, index) => (
            <div
              key={index}
              className="border border-blue-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 mb-4">{item.desc}</p>
                <Link to="/solution-detail" className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition">
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FindIndustry;
