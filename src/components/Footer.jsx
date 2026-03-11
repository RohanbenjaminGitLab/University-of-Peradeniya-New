import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaLinkedin,
  FaArrowUp,
  FaSun,
  FaMoon,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import devImg from "../assets/Asmiya.jpg";

export default function Footer() {
  const [typed, setTyped] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const text = `© ${new Date().getFullYear()} MyWebsite. All Rights Reserved.`;

  const iconClass =
    "text-xl md:text-2xl transition-all duration-300 hover:scale-125 hover:-translate-y-1";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <footer className="relative mt-16 overflow-hidden">

      {/* Background */}
      <div
        className={`absolute inset-0 blur-3xl opacity-70 ${
          darkMode
            ? "bg-gray-800"
            : "bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-700"
        }`}
      ></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className={`relative rounded-2xl p-6 md:p-10 backdrop-blur-xl ${
          darkMode ? "bg-gray-900/70 text-gray-300" : "bg-white/10 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Social Icons */}
          <div className="flex gap-5 justify-center md:justify-start">
            <FaFacebook className={`${iconClass} hover:text-blue-400`} />
            <FaLinkedin className={`${iconClass} hover:text-blue-500`} />
            <FaInstagram className={`${iconClass} hover:text-pink-400`} />
            <FaWhatsapp className={`${iconClass} hover:text-green-400`} />
            <FaPhoneAlt className={`${iconClass} hover:text-yellow-400`} />
          </div>

          {/* Center Text */}
          <div className="text-center max-w-md">
            <p className="text-sm font-mono opacity-80">{typed}</p>

            <p className="mt-2 text-sm opacity-80">Designed with ❤️ by</p>

            <p className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-white">
              Muhammad Ameen Fathima Asmiya
            </p>

            <p className="text-sm opacity-70">
              Junior Web Developer
            </p>
          </div>

          {/* Developer */}
          <div className="flex flex-col items-center">
            <motion.img
              whileHover={{ scale: 1.1 }}
              src={devImg}
              alt="developer"
              className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-white/40 shadow-xl object-cover"
            />

            <p className="mt-2 text-sm text-center">
              Developed by <br />
              <span className="text-yellow-300 font-semibold">
                Ameen Fathima Asmiya
              </span>
            </p>
          </div>
        </div>

        {/* Dark Mode Button */}
        <div className="absolute top-4 right-4">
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
      </motion.div>

      {/* Back To Top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ scale: 1.15 }}
        className="fixed bottom-6 right-6 bg-indigo-600 p-3 rounded-full shadow-xl text-white"
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  );
}