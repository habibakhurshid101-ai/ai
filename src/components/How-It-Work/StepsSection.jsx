import React from "react";

const StepsSection = () => {
  return (
    <section className="w-full bg-white px-6 md:px-20 py-20">
      {/* Top Heading */}
      <div className="text-center mb-16">
        <button className="text-sm text-blue-500 font-medium uppercase border border-blue-300 px-4 py-1 rounded-full mb-4">
          Setup Now
        </button>
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
          Let's Start Hire <span className="text-blue-500">AI Customer Services</span>
        </h2>
        <p className="text-gray-500 mt-3 text-sm md:text-base">
          Here the steps to hiring and setup your new AI customer services.
        </p>
      </div>

      {/* Steps Section */}
      <div className="flex flex-col gap-20">
        {/* STEP 1 */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2">
            <h3 className="text-sm font-semibold text-blue-500 uppercase mb-2">
              Step 1
            </h3>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Sign Up to <span className="text-blue-500">HAIchat</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Create your account using your business email, fill the important
              information to help our AI know better about your business. So your
              AI Customer Service will be smarter and know your business.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <img
              src="img-13.png"
              alt="Signup Illustration"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>
        </div>

        {/* STEP 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-10">
          <div className="md:w-1/2">
            <h3 className="text-sm font-semibold text-blue-500 uppercase mb-2">
              Step 2
            </h3>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Customize Your <span className="text-blue-500">Chatbot</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Choose a plan that suits your needs and start customizing. Tailor
              the chatbot to meet your business needs by adding your brand’s
              unique voice, tone, and design.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <img
              src="img-14.png"
              alt="Customize Chatbot"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>
        </div>

        {/* STEP 3 */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2">
            <h3 className="text-sm font-semibold text-blue-500 uppercase mb-2">
              Step 3
            </h3>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Training Your <span className="text-blue-500">AI</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Use HAIchat training tools to refine responses and test your
              chatbot's interactions, ensuring it aligns with your business
              objectives. Bring your resources, website pages and documentation,
              let AI learn it.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <img
              src="img-15.png"
              alt="Training AI"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>
        </div>

        {/* STEP 4 (New Step) */}
        <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-10">
          <div className="md:w-1/2">
            <h3 className="text-sm font-semibold text-blue-500 uppercase mb-2">
              Step 4
            </h3>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Launch Your <span className="text-blue-500">AI Service</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Test your chatbot in real-time, gather feedback from your team,
              and launch it live to assist your customers 24/7.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <img
              src="img-16.png"
              alt="Launch AI Service"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
