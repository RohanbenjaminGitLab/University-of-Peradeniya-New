import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import {
  FaHome,
  FaInfoCircle,
  FaEnvelope,
  FaBook,
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
} from "react-icons/fa";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const menuItems = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "About", path: "/about", icon: <FaInfoCircle /> },
    { name: "Publications", path: "/publications", icon: <FaBook /> },
    { name: "Contact", path: "/contact", icon: <FaEnvelope /> },
  ];

  return (
    <nav
      className={`fixed w-full top-0 z-50 ${
        darkMode
          ? "bg-gray-900"
          : "bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-600"
      } shadow-lg`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3">

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src={logo}
            alt="logo"
            className="h-14 w-14 md:h-16 md:w-16 rounded-full border-2 border-white shadow-md"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-lg font-medium">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center space-x-2 transition ${
                location.pathname === item.path
                  ? "text-yellow-300"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}

          {/* Dark Mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
          >
            {darkMode ? (
              <FaSun className="text-yellow-400" />
            ) : (
              <FaMoon className="text-white" />
            )}
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="md:hidden flex items-center space-x-3">

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-white/20"
          >
            {darkMode ? (
              <FaSun className="text-yellow-400" />
            ) : (
              <FaMoon className="text-white" />
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 py-4" : "max-h-0"
        } overflow-hidden ${
          darkMode
            ? "bg-gray-900"
            : "bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-600"
        }`}
      >
        <ul className="flex flex-col items-center space-y-4 text-lg font-medium">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center space-x-2 transition ${
                location.pathname === item.path
                  ? "text-yellow-300"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </ul>
      </div>

      {/* Bottom Glow */}
      <div className="h-[2px] w-full bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-500"></div>
    </nav>
  );
}