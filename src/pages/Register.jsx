import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

import BlackNavBar from "../components/BlackNavBar";
import GoToTop from "../components/GoToTop";
import RegImg from "../assets/images/reg.jpg";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.firstName &&
      formData.lastName &&
      formData.email &&
      formData.password.length >= 3
    ) {
      setSuccess("Account created successfully!");
      setError("");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } else {
      setError("Please fill all fields correctly");
      setSuccess("");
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

          {/* LEFT FORM */}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-green-700">
              Create Account 🚀
            </h2>

            <p className="text-sm mt-2 text-gray-500">
              Join MediQuick and manage your pharmacy easily.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              {/* NAME */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.input
                  whileFocus={{ scale: 1.05 }}
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-green-400 outline-none"
                  required
                />

                <motion.input
                  whileFocus={{ scale: 1.05 }}
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-green-400 outline-none"
                  required
                />
              </div>

              {/* EMAIL */}
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-green-400 outline-none"
                required
              />

              {/* PASSWORD */}
              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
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
                Sign Up
              </motion.button>

              {/* FEEDBACK */}
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-500 text-sm"
                >
                  {error}
                </motion.p>
              )}

              {success && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-500 text-sm"
                >
                  {success}
                </motion.p>
              )}
            </form>

            {/* DIVIDER */}
            <div className="flex items-center my-6">
              <hr className="flex-1 border-gray-300" />
              <span className="px-3 text-gray-500 text-sm">OR</span>
              <hr className="flex-1 border-gray-300" />
            </div>

            {/* GOOGLE */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full border py-2 rounded-lg hover:bg-green-100 transition"
            >
              Sign Up with Google
            </motion.button>

            {/* LOGIN */}
            <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
              <p>Already have an account?</p>
              <Link to="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 border rounded-lg hover:bg-green-600 hover:text-white transition"
                >
                  Login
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
              src={RegImg}
              alt="register"
              className="object-cover w-full h-full"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <div className="absolute inset-0 bg-green-900/20"></div>
          </motion.div>
        </motion.div>
      </section>

      <GoToTop />
    </main>
  );
}