import React from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-[#002E6E] text-white pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-16 border-b border-blue-400/30 pb-10">
          {/* Logo + Text */}
          <div>     
           <img src="logo.png" alt="Logo" className="w-40 h-20 object-contain" />
            <p className="text-sm mt-2 text-gray-300 max-w-xs">
              AI Chatbot Customer Service for increase Business Productivity
            </p>
          </div>

          {/* App Buttons */}
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white text-[#002E6E]  hover:text-white transition-all duration-300 px-4 py-2 rounded-lg shadow-lg">
              <FaGooglePlay size={20} />
              <span className="text-sm font-medium">Get it on Google Play</span>
            </button>
            <button className="flex items-center gap-2 bg-white text-[#002E6E]  hover:text-white transition-all duration-300 px-4 py-2 rounded-lg shadow-lg">
              <FaApple size={20} />
              <span className="text-sm font-medium">Download on App Store</span>
            </button>
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-8 mt-10 text-sm">
          {/* Company */}
          <div>
            <h3 className="font-semibold text-blue-500 mb-3 uppercase tracking-wide">Company</h3>
            <ul className="space-y-2 text-gray-300">
              {["About Us", "Our Team", "Contact Us", "Blog", "Resources"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-orange-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-blue-500 mb-3 uppercase tracking-wide">Product</h3>
            <ul className="space-y-2 text-gray-300">
              {["Pricing", "Solutions", "Testimonials", "How it Works", "System Status"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="hover:text-orange-400 transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold text-blue-500 mb-3 uppercase tracking-wide">Features</h3>
            <ul className="space-y-2 text-gray-300">
              {[
                "Natural Language",
                "24/7 Availability",
                "Seemless Integration",
                "Multiple Login",
                "User Role",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className=" transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Start Compare */}
          <div>
            <h3 className="font-semibold text-blue-500 mb-3 uppercase tracking-wide">Start Compare</h3>
            <ul className="space-y-2 text-gray-300">
              {[
                "AI vs Human CS",
                "HAIchat vs Chativity",
                "Chatbot AI vs Traditional Chatbot",
                "HAIchat vs Openchat",
                "Before and After use HAIchat",
                "Training AI vs Training Employee",
                "Investment Fee & ROI",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className=" transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-blue-400/30 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs gap-3">
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            {["Legal", "Privacy Policy", "Site Terms", "Cookie Policy", "Security"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className=" transition-colors duration-300"
                >
                  {item}
                </a>
              )
            )}
          </div>
          <p className="text-center md:text-right">
            © 2024 HAIchat Elementor Template Kit by Underline Webb
          </p>
        </div>
      </div>
    </footer>
  );
}