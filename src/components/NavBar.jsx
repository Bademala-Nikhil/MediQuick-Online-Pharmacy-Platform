/* eslint-disable react/no-unescaped-entities */
import { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import Logo from "../assets/logos/logo.png";
import { ThemeContext } from "../context/ThemeContext";

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { darkMode, setDarkMode } = useContext(ThemeContext);

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Buy Medicine", path: "/medicine-search" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 w-full h-[80px] bg-white dark:bg-gray-900 shadow-md z-50 px-4 md:px-10 flex items-center justify-between"
    >

      {/* LOGO */}
      <Link to="/" className="flex items-center gap-2">
        <img src={Logo} className="w-12 h-12" />
        <span className="text-2xl font-bold text-green-600">
          MediQuick
        </span>
      </Link>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex items-center gap-8">

        {/* NAV LINKS */}
        {navLinks.map((link) => (
          <motion.div key={link.name}>
            <Link
              to={link.path}
              className="relative text-gray-800 dark:text-gray-200 font-medium group"
            >
              {link.name}

              {/* Hover underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all group-hover:w-full"></span>

              {/* Active underline */}
              {isActive(link.path) && (
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 w-full h-[2px] bg-green-600"
                />
              )}
            </Link>
          </motion.div>
        ))}

        {/* 🌗 DARK MODE */}
        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* AUTH BUTTON */}
        {isLoggedIn ? (
          <>
            <Link
              to="/dashboard/overview"
              className="text-gray-800 dark:text-gray-200"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => navigate("/register")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Login / Register
          </button>
        )}
      </div>

      {/* MOBILE BUTTONS */}
      <div className="md:hidden flex items-center gap-3">

        {/* DARK MODE */}
        <button onClick={() => setDarkMode((prev) => !prev)}>
          {darkMode ? <Sun /> : <Moon />}
        </button>

        {/* MENU TOGGLE */}
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
            className="fixed top-[80px] right-0 w-[75%] h-screen bg-white dark:bg-gray-900 p-6 flex flex-col gap-6 shadow-lg"
          >

            {/* LINKS */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-800 dark:text-gray-200"
              >
                {link.name}
              </Link>
            ))}

            {/* AUTH */}
            {isLoggedIn ? (
              <>
                <Link
                  to="/dashboard/overview"
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-800 dark:text-gray-200"
                >
                  Dashboard
                </Link>

                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/register");
                }}
                className="bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Login / Register
              </button>
            )}

          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}