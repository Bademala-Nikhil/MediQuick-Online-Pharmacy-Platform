import { useState, useContext } from "react";
import BlackNavBar from "../components/BlackNavBar";
import GoToTop from "../components/GoToTop";
import LoginImg from "../assets/images/log.jpg";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password.length >= 3) {
      login({ email });
      navigate("/medicine-search");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <main className="bg-gradient-to-br from-green-50 to-white min-h-screen overflow-x-hidden">
      <BlackNavBar />

      <section className="flex items-center justify-center px-4 py-10 md:py-16">

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 80 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl w-full max-w-5xl flex flex-col md:flex-row overflow-hidden border border-gray-200"
        >

          {/* LEFT SIDE */}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-green-700">
              Welcome Back 👋
            </h2>

            <p className="text-sm mt-2 text-gray-500">
              Login to continue managing your pharmacy easily.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-500 text-sm"
                >
                  {error}
                </motion.p>
              )}

              {/* EMAIL */}
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-green-400 outline-none"
                required
              />

              {/* PASSWORD */}
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-green-400 outline-none"
                required
              />

              {/* BUTTON */}
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0px 0px 20px #22c55e",
                }}
                whileTap={{ scale: 0.9 }}
                className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
              >
                Log In
              </motion.button>
            </form>

            {/* EXTRA */}
            <div className="text-right mt-3">
              <p className="text-sm text-gray-600 hover:text-green-600 cursor-pointer">
                Forgot Password?
              </p>
            </div>

            {/* DIVIDER */}
            <div className="flex items-center my-6">
              <hr className="flex-1 border-gray-300" />
              <span className="px-3 text-gray-500 text-sm">OR</span>
              <hr className="flex-1 border-gray-300" />
            </div>

            {/* GOOGLE BUTTON */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full border py-2 rounded-lg hover:bg-green-100 transition"
            >
              Login with Google
            </motion.button>

            {/* REGISTER */}
            <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
              <p>Don't have an account?</p>
              <Link to="/register">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 border rounded-lg hover:bg-green-600 hover:text-white transition"
                >
                  Register
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="hidden md:flex w-1/2 relative"
          >
            <motion.img
              src={LoginImg}
              alt="login"
              className="object-cover w-full h-full"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            {/* OVERLAY EFFECT */}
            <div className="absolute inset-0 bg-green-900/20"></div>
          </motion.div>
        </motion.div>
      </section>

      <GoToTop />
    </main>
  );
}