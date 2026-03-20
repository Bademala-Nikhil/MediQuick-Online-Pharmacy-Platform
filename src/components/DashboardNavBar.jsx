import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Logo from "../assets/logos/logo.png";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

function DashboardNavBar() {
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
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full h-[70px] bg-[#002929] shadow-md px-4 md:px-10 flex items-center justify-between"
    >
      {/* LOGO */}
      <motion.div
        whileTap={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2"
      >
        <Link to="/" className="flex items-center gap-2">
          <img src={Logo} alt="logo" className="w-10 h-10" />
          <span className="text-white font-bold text-lg">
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
              className="relative text-white px-2 py-1 group"
            >
              {link.name}

              {/* underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-400 transition-all duration-300 group-hover:w-full"></span>

              {isActive(link.path) && (
                <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-green-400"></span>
              )}
            </Link>
          </motion.div>
        ))}

        {isLoggedIn ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={handleLogout}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Logout
          </motion.button>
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
          {menuOpen ? <X size={26} color="white" /> : <Menu size={26} color="white" />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.4 }}
            className="absolute top-[70px] left-0 w-full bg-[#002929] flex flex-col items-center gap-6 py-6 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-white text-lg hover:text-green-400"
              >
                {link.name}
              </Link>
            ))}

            {isLoggedIn ? (
              <button onClick={handleLogout} className="text-white">
                Logout
              </button>
            ) : (
              <Link to="/login" className="text-white">
                Login / Register
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default DashboardNavBar;