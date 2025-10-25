import React from "react";

const Testimonials = () => {
  return (
    <section className="w-full bg-gradient-to-b from-[#F8FAFF] to-[#EEF2FF] px-4 sm:px-8 md:px-10 lg:px-20 py-16 md:py-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-end gap-10 md:gap-16">
        {/* LEFT SIDE — heading + image */}
        <div className="w-full md:w-1/2 flex flex-col items-start space-y-6">
          <div className="text-left space-y-3">
            <span className="inline-block border border-blue-400 text-blue-600 font-medium px-4 py-3 rounded-full text-xs sm:text-sm">
              TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-snug">
              What <span className="text-blue-600">Our Clients</span> Say
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-md">
              Their positive experiences are a testament to our commitment to
              excellence.
            </p>
          </div>

          {/* Image */}
          <div className="relative w-full flex justify-center mt-4">
            <img
              src="img-2.jpg"
              alt="Client testimonial"
              className="w-full max-w-lg sm:max-w-xl md:max-w-2xl rounded-2xl object-cover shadow-xl border-b-4 border-blue-200"
            />
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl p-4 sm:p-5">
              <p className="text-sm sm:text-base font-medium text-blue-600">
                Box Delivery
              </p>
              <p className="font-semibold text-gray-800 text-sm sm:text-base">
                Samantha Veronica
              </p>
              <p className="text-xs sm:text-sm text-gray-500">
                Marketing Manager
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE — testimonial cards (TALLER) */}
        <div className="w-full md:w-1/2 flex flex-col justify-end space-y-8 md:mt-16">
          {/* Testimonial 1 */}
          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-10 border border-gray-100 h-[200px]  flex flex-col justify-between">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              With HALchat, over 70% of our routine inquiries are automated,
              improving response time by 50%. It has simplified communication
              across our departments.
            </p>
            <div className="flex items-center gap-3 pt-6">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Christ Almaz"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-blue-600 text-base">
                  Christ Almaz
                </p>
                <p className="text-gray-500 text-sm">
                  Marketing Manager at The Green Camo
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white rounded-2xl shadow-md p-4 sm:p-10 border border-gray-100 h-[200px]  flex flex-col justify-between">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              This instantly handles client questions, freeing our team to
              focus on growth. It's a game changer during peak hours and keeps
              customers satisfied every time.
            </p>
            <div className="flex items-center gap-3 pt-6">
              <img
                src="https://randomuser.me/api/portraits/men/45.jpg"
                alt="Carlos Fernandez"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-blue-600 text-base">
                  Carlos Fernandez
                </p>
                <p className="text-gray-500 text-sm">
                  CEO at EcoLight Solar Solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
