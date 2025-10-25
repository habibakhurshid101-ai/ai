import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeout = useRef(null);

  const handleMouseEnter = (menu) => {
    clearTimeout(closeTimeout.current);
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setOpenMenu(null);
    }, 400);
  };

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="p-[2px] rounded-full bg-gradient-to-r from-[#3f12bc] via-[#5280e4] to-[#099add] shadow-[0_0_15px_rgba(145,18,188,0.2)]">
        <nav className="flex items-center justify-between bg-white rounded-full px-8 py-3">
          {/* Logo */}
          <div className="flex items-center flex-none">
            <Link to="/" className="flex items-center">
              <img
                src="/logo.png"
                alt="Logo"
                className="w-28 h-16 object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium flex-1 justify-center">
            <li>
              <Link to="/" className="hover:text-blue-600 transition">
                Home
              </Link>
            </li>

            {/* Products Dropdown */}
            <li
              className="relative group"
              onMouseEnter={() => handleMouseEnter("products")}
              onMouseLeave={handleMouseLeave}
            >
              <button className="flex items-center hover:text-blue-600">
                Products <ChevronDown size={16} className="ml-1" />
              </button>
              {openMenu === "products" && (
                <ul className="absolute top-full left-0 mt-2 bg-white shadow-md rounded-xl py-2 w-48">
                  {[
                    { name: "Features", path: "/features" },
                    { name: "Solution", path: "/solutions" },
                    { name: "How It Works", path: "/how-it-works" },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.path}
                        className="block px-4 py-2 hover:bg-purple-50"
                        onClick={() => setOpenMenu(null)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* Blog (simple link now) */}
            <li>
              <Link to="/blog" className="hover:text-blue-600 transition">
                Blog
              </Link>
            </li>

            {/* Pricing */}
            <li>
              <Link to="/pricing" className="hover:text-blue-600 transition">
                Pricing
              </Link>
            </li>

            {/* Company Dropdown */}
            <li
              className="relative group"
              onMouseEnter={() => handleMouseEnter("company")}
              onMouseLeave={handleMouseLeave}
            >
              <button className="flex items-center hover:text-purple-600">
                Company <ChevronDown size={16} className="ml-1" />
              </button>
              {openMenu === "company" && (
                <ul className="absolute top-full left-0 mt-2 bg-white shadow-md rounded-xl py-2 w-40">
                  {[
                    { name: "About Us", path: "/about-us" },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.path}
                        className="block px-4 py-2 hover:bg-purple-50"
                        onClick={() => setOpenMenu(null)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-4">
         <Link to="/contact-us" className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
             Contact Us
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-800"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white rounded-2xl mt-2 shadow-lg py-4 px-6 animate-fadeIn">
            <ul className="flex flex-col gap-4 text-gray-700">
              <li>
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/features" onClick={() => setMobileOpen(false)}>
                  Features
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={() => setMobileOpen(false)}>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/pricing" onClick={() => setMobileOpen(false)}>
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/about-us" onClick={() => setMobileOpen(false)}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact-us" onClick={() => setMobileOpen(false)}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
