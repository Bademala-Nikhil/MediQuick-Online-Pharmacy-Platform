import { Link, useNavigate, useLocation } from "react-router-dom";
import Logo from "../assets/logos/logo.png";
import { useEffect, useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function BlackNavBar() {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/api/auth/status",
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (response.ok) {
          const data = await response.json();
          setIsLoggedIn(data.isLoggedIn);
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        setIsLoggedIn(false);
      }
    };

    checkLoginStatus();
  }, [setIsLoggedIn]);

  const handleLogout = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
        }
      );

      if (response.ok) {
        setIsLoggedIn(false);
        navigate("/");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Buy Medicine", path: "/medicine-search" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      initial={{ x: -120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full h-[80px] bg-white shadow-md z-50 px-4 md:px-10 flex items-center justify-between"
    >
      {/* LOGO */}
      <motion.div
        whileTap={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Link to="/" className="flex items-center gap-2">
          <img src={Logo} alt="logo" className="w-10 h-10" />
          <span className="text-xl font-bold text-green-600">
            MediQuick
          </span>
        </Link>
      </motion.div>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link, i) => (
          <motion.div
            key={link.name}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.15 }}
          >
            <Link
              to={link.path}
              className="relative text-gray-800 font-medium px-2 py-1 group"
            >
              {link.name}

              {/* underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>

              {isActive(link.path) && (
                <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-green-600"></span>
              )}
            </Link>
          </motion.div>
        ))}

        {/* AUTH */}
        {isLoggedIn ? (
          <>
            <Link
              to="/dashboard/overview"
              className="hover:text-green-600 transition"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Login / Register
          </Link>
        )}
      </div>

      {/* MOBILE BUTTON */}
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-[80px] right-0 w-[70%] h-screen bg-white shadow-lg flex flex-col p-6 gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-800 hover:text-green-600"
              >
                {link.name}
              </Link>
            ))}

            {isLoggedIn ? (
              <>
                <Link to="/dashboard/overview">Dashboard</Link>
                <button onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <Link to="/login">Login / Register</Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}