import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { FaCheck, FaTimes } from "react-icons/fa";

const plans = [
  {
    title: "Basic",
    price: "$29",
    period: "/month",
    subtitle: "Suitable for small business",
    highlighted: false,
    features: [true, true, true, true, true, true, false, false, false],
  },
  {
    title: "Professional",
    price: "$79",
    period: "/month",
    subtitle: "Perfect for growing business",
    highlighted: true,
    features: [true, true, true, true, true, true, true, true, true],
  },
  {
    title: "Enterprise",
    price: "$149",
    period: "/month",
    subtitle: "Ideal for established business",
    highlighted: false,
    features: [true, true, true, true, true, true, true, true, true],
  },
];

const featureList = [
  "1,000 monthly interactions",
  "Advanced automated responses",
  "Integration messaging platform",
  "Customizable chatbot personality",
  "Enhanced reporting and analytics",
  "Priority email support",
  "Chat and phone support",
  "Realtime AI Training",
  "API access for custom integrations",
];

const FeatureItem = ({ included, isDark, text }) => (
  <li className="flex items-start space-x-3">
    {included ? (
      <FaCheck
        className={`mt-1 text-lg ${
          isDark ? "text-white" : "text-blue-600"
        }`}
      />
    ) : (
      <FaTimes
        className={`mt-1 text-lg ${
          isDark ? "text-white/70" : "text-red-500"
        }`}
      />
    )}
    <span
      className={`text-base md:text-lg ${
        isDark ? "text-white" : "text-gray-700"
      }`}
    >
      {text}
    </span>
  </li>
);

const PricingCards = () => {
  const controlsLeft = useAnimation();
  const controlsCenter = useAnimation();
  const controlsRight = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      await controlsCenter.start({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.6, ease: "easeOut" },
      });
      controlsLeft.start({
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: "easeOut" },
      });
      controlsRight.start({
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: "easeOut" },
      });
    };
    sequence();
  }, [controlsLeft, controlsCenter, controlsRight]);

  return (
    <section className="w-full bg-white min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-10  py-16 sm:py-20 md:py-24">
      {/* Header */}
      <div className="text-center mb-14">
        <span className="inline-block bg-white/40 backdrop-blur-sm text-blue-600 font-semibold uppercase tracking-wide px-5 py-2 rounded-md mb-3 text-base sm:text-lg md:text-xl shadow-md">
          PRICING
        </span>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 leading-snug">
          Choose The Right Plan to Suite
          <br />
          <span className="text-blue-600">Your Business</span>
        </h1>
        <p className="mt-4 text-gray-600 text-sm sm:text-base md:text-lg max-w-md mx-auto">
          Each package ensures your chatbot scales with your growth.
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10 w-full max-w-7xl">
        {/* Left Card */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={controlsLeft}
          whileHover={{ y: -10, transition: { duration: 0.3 } }}
          className="rounded-2xl p-8 sm:p-10 w-full max-w-sm bg-white text-gray-800 shadow-lg border border-blue-400 hover:shadow-blue-100 transition-all duration-500"
        >
          <h3 className="text-2xl font-semibold">{plans[0].title}</h3>
          <p className="text-4xl font-bold mt-3">
            {plans[0].price}{" "}
            <span className="text-lg font-medium text-gray-500">
              {plans[0].period}
            </span>
          </p>
          <p className="text-base mt-2 text-gray-500">{plans[0].subtitle}</p>

          <ul className="mt-6 space-y-3">
            {featureList.map((text, i) => (
              <FeatureItem
                key={i}
                included={plans[0].features[i]}
                text={text}
                isDark={false}
              />
            ))}
          </ul>

          <button className="mt-8 w-full py-3 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white text-lg">
            Get Started
          </button>
        </motion.div>

        {/* Center (Highlighted) Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={controlsCenter}
          whileHover={{ y: -10, transition: { duration: 0.3 } }}
          className="rounded-2xl p-8 sm:p-10 w-full max-w-sm bg-blue-600 text-white shadow-2xl border border-blue-500 transition-all duration-500"
        >
          <h3 className="text-2xl font-semibold">{plans[1].title}</h3>
          <p className="text-4xl font-bold mt-3">
            {plans[1].price}{" "}
            <span className="text-lg font-medium text-white/70">
              {plans[1].period}
            </span>
          </p>
          <p className="text-base mt-2 text-white/80">{plans[1].subtitle}</p>

          <ul className="mt-6 space-y-3">
            {featureList.map((text, i) => (
              <FeatureItem
                key={i}
                included={plans[1].features[i]}
                text={text}
                isDark={true}
              />
            ))}
          </ul>

          <button className="mt-8 w-full py-3 rounded-lg font-semibold bg-white text-blue-600 hover:bg-gray-100 text-lg">
            Get Started
          </button>
        </motion.div>

        {/* Right Card */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={controlsRight}
          whileHover={{ y: -10, transition: { duration: 0.3 } }}
          className="rounded-2xl p-8 sm:p-10 w-full max-w-sm bg-white text-gray-800 shadow-lg border border-blue-400 hover:shadow-blue-100 transition-all duration-500"
        >
          <h3 className="text-2xl font-semibold">{plans[2].title}</h3>
          <p className="text-4xl font-bold mt-3">
            {plans[2].price}{" "}
            <span className="text-lg font-medium text-gray-500">
              {plans[2].period}
            </span>
          </p>
          <p className="text-base mt-2 text-gray-500">{plans[2].subtitle}</p>

          <ul className="mt-6 space-y-3">
            {featureList.map((text, i) => (
              <FeatureItem
                key={i}
                included={plans[2].features[i]}
                text={text}
                isDark={false}
              />
            ))}
          </ul>

          <button className="mt-8 w-full py-3 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white text-lg">
            Get Started
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingCards;
