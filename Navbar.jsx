import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    "Home",
    "About",
   
    "Facilities",
    "Gallery",
    "Admissions",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="School Logo"
              className="w-14 h-14 object-contain"
            />

            <div>
              <h1 className="text-sm md:text-lg font-bold text-[#1E1B4B] leading-tight">
                SAYYID MADANI
              </h1>
              <p className="text-xs text-gray-600">
                English Medium School
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-medium text-gray-700 hover:text-[#1E1B4B] transition"
              >
                {link}
              </a>
            ))}

            <button className="bg-[#1E1B4B] text-white px-5 py-2 rounded-full hover:scale-105 transition">
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button
            className="lg:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-gray-700 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            ))}

            <button className="bg-[#1E1B4B] text-white py-3 rounded-lg">
              Apply Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;