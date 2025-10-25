import React from "react";
import { blogs } from "../../constants";
import { motion } from "framer-motion"; // 👈 this import was missing

function BlogSection() {
  return (
    <div>
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-12">
            Latest Blog Posts
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {blogs.map((blog, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-blue-700 hover:text-blue-900 transition-colors duration-200 mb-2">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    {blog.date} • {blog.comments}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {blog.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogSection;
