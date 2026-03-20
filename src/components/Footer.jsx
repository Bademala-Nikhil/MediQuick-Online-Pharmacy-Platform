import Logo from "../assets/logos/logo.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Github,
  Globe,
  Linkedin,
  Instagram,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col items-center w-full overflow-hidden">

      {/* CTA SECTION */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        className="w-[95%] md:w-[80%] bg-[#002929] rounded-xl px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6 -mb-20 z-50"
      >
        <motion.div variants={item}>
          <h2 className="text-white text-2xl md:text-4xl font-bold">
            Looking for a Medicine?
          </h2>
          <p className="text-gray-300 mt-3">
            Find the Medicine you are looking for.
          </p>
        </motion.div>

        <motion.div variants={item}>
          <Link
            to="/medicine-search"
            className="bg-green-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-transparent hover:text-green-400 border border-green-600 transition transform hover:scale-105"
          >
            Search Medicine
          </Link>
        </motion.div>
      </motion.div>

      {/* FOOTER */}
      <footer className="w-full bg-green-100 pt-32 pb-6 px-4 md:px-12">

        {/* GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
        >

          {/* NEWSLETTER */}
          <motion.div variants={item} className="md:col-span-2">
            <h1 className="text-xl font-semibold text-black">
              Subscribe to Our Newsletter
            </h1>

            <div className="flex flex-col sm:flex-row mt-5 gap-3">
              <input
                type="text"
                placeholder="Email Address"
                className="px-4 py-2 border border-green-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400 w-full"
              />
              <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-transparent hover:text-green-700 border border-green-600 transition transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div variants={item}>
            <p className="font-semibold text-black mb-4">Quick Links</p>
            <div className="flex flex-col gap-2">
              <Link className="hover:text-green-600 hover:translate-x-1 transition" to="/">Home</Link>
              <Link className="hover:text-green-600 hover:translate-x-1 transition" to="/dashboard/overview">Dashboard</Link>
              <Link className="hover:text-green-600 hover:translate-x-1 transition" to="/contact">Contact</Link>
            </div>
          </motion.div>

          {/* INFO LINKS */}
          <motion.div variants={item}>
            <p className="font-semibold text-black mb-4">Info Links</p>
            <div className="flex flex-col gap-2">
              <Link className="hover:text-green-600 hover:translate-x-1 transition" to="/">Home</Link>
              <Link className="hover:text-green-600 hover:translate-x-1 transition" to="/about">About</Link>
              <Link className="hover:text-green-600 hover:translate-x-1 transition" to="/new-medicines">Add Medicines</Link>
              <Link className="hover:text-green-600 hover:translate-x-1 transition" to="/contact">Contact</Link>
            </div>
          </motion.div>
        </motion.div>

        {/* BOTTOM */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="flex flex-col md:flex-row justify-between items-center mt-12 gap-6"
        >

          {/* LOGO + NAME */}
          <motion.div
            variants={item}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <img src={Logo} alt="logo" className="w-12 h-12" />
            <h1 className="text-xl font-bold text-green-700">MediQuick</h1>
          </motion.div>

          {/* ICONS */}
          <motion.div variants={item} className="flex gap-5">
            {[Github, Globe, Linkedin, Instagram, MessageCircle].map(
              (Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2, y: -4 }}
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow hover:bg-green-600 hover:text-white transition"
                >
                  <Icon size={18} />
                </motion.a>
              )
            )}
          </motion.div>
        </motion.div>

        {/* COPYRIGHT */}
        <div className="mt-8 text-center bg-[#002929] text-white py-3 rounded-md">
          © {currentYear} MediQuick. All rights reserved.
        </div>
      </footer>
    </div>
  );
}