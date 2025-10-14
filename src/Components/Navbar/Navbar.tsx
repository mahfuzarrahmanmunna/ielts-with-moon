import React, { useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react"; // optional icons

const navItems = [
  { label: "Home", path: "/" },
  { label: "Course", path: "/product/ielts-course" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Navbar: React.FC = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-primary hover:text-primary-focus transition-colors"
        >
          <img
            src="https://i.ibb.co/m5kyNH0j/Screenshot-2025-07-25-175312.png"
            className="h-12 w-auto"
            alt="Logo"
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex gap-8 items-center font-medium">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`transition-colors text-lg px-2 py-1 rounded-md hover:text-primary hover:bg-gray-100 ${
                  location.pathname === item.path
                    ? "text-primary font-semibold bg-gray-100"
                    : "text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Enroll Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn btn-primary hidden lg:block text-white px-6 py-2 rounded-md"
        >
          Enroll Now
        </motion.button>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden btn btn-ghost"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="flex flex-col gap-3 px-6 py-4 bg-white shadow lg:hidden border-t border-gray-200"
          >
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={closeMenu}
                  className={`block py-2 px-3 rounded-md transition-colors hover:text-primary hover:bg-gray-100 ${
                    location.pathname === item.path
                      ? "text-primary font-semibold bg-gray-100"
                      : "text-gray-700"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              className=" mt-3 px-4 py-2 rounded-md"
              onClick={closeMenu}
            >
              Enroll Now
            </motion.button>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;