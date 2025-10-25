import React from "react";

const ScheduleCall = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 bg-gradient-to-b from-white to-blue-50 min-h-screen">
      {/* LEFT SIDE */}
      <div className="md:w-5/12 space-y-6 text-center md:text-left">
        {/* Button */}
        <span className="inline-block bg-white text-blue-700 font-semibold px-6 py-2 rounded-full text-sm md:text-base shadow-sm border border-blue-300 tracking-wide">
          SCHEDULE A CALL
        </span>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold leading-snug">
          It’s Time to Hire{" "}
          <span className="text-blue-600">AI Customer Services</span>
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-base md:text-lg max-w-md">
          Don't waste your time. We're here to ensure you have the best
          experience possible.
        </p>

        {/* Decorative Circle */}
        <div className="hidden md:block w-32 h-32 bg-blue-600 rounded-full blur-3xl opacity-40 mt-10"></div>
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="md:w-7/12 w-full bg-white shadow-xl rounded-2xl p-10 mt-10 md:mt-0">
        <form className="space-y-6">
          {/* Name Row */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <label className="block text-gray-700 font-medium mb-2">
                First Name
              </label>
              <input
                type="text"
                placeholder="e.g. John"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="w-full">
              <label className="block text-gray-700 font-medium mb-2">
                Last Name
              </label>
              <input
                type="text"
                placeholder="e.g. Doe"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Email and Date */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <label className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="e.g. yourmail@example.com"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="w-full">
              <label className="block text-gray-700 font-medium mb-2">
                Pick a Date
              </label>
              <input
                type="date"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Subject
            </label>
            <input
              type="text"
              placeholder="Your message subject"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Insert your message here"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>
          </div>

          {/* Button (Right Side) */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-full hover:opacity-90 transition"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ScheduleCall;
