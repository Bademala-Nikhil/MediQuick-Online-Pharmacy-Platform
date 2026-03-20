/* eslint-disable react/no-unescaped-entities */
import { motion } from "framer-motion";
import { useState } from "react";
import HeroImg from "../assets/images/bg-home.png";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import GoToTop from "../components/GoToTop";
import {
  Mail,
  Phone,
  Clock,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    copy: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully (Frontend)");
    setForm({ name: "", email: "", message: "", copy: false });
  };

  return (
    <main className="overflow-x-hidden">

      {/* HERO */}
      <section
        style={{ backgroundImage: `url(${HeroImg})` }}
        className="w-full min-h-screen bg-cover bg-center relative flex flex-col justify-center items-center"
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <NavBar />

        <motion.div
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4"
        >
          <p className="text-green-400 tracking-widest animate-pulse">
            Home / Contact
          </p>

          {/* GLOW TITLE */}
          <motion.h1
            className="text-white text-4xl md:text-6xl font-extrabold mt-4"
            animate={{
              textShadow: [
                "0px 0px 10px #22c55e",
                "0px 0px 40px #22c55e",
                "0px 0px 10px #22c55e",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Get in Touch
          </motion.h1>

          <motion.p
            className="text-gray-300 mt-6 text-lg"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            We’d love to hear from you
          </motion.p>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 px-4 md:px-10 flex justify-center bg-gray-50">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ x: -150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-gray-200 space-y-5"
          >
            <h2 className="text-3xl font-bold text-green-700 mb-2">
              Send Message
            </h2>

            {/* INPUTS */}
            <motion.input
              whileFocus={{ scale: 1.04 }}
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              required
            />

            <motion.input
              whileFocus={{ scale: 1.04 }}
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              required
            />

            <motion.textarea
              whileFocus={{ scale: 1.04 }}
              rows="4"
              placeholder="Write your message..."
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              required
            />

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.copy}
                onChange={(e) =>
                  setForm({ ...form, copy: e.target.checked })
                }
              />
              Send me a copy
            </label>

            <motion.button
              whileHover={{
                scale: 1.08,
                boxShadow: "0px 0px 20px #22c55e",
              }}
              whileTap={{ scale: 0.9 }}
              className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
            >
              Send Message
            </motion.button>
          </motion.form>

          {/* CONTACT INFO */}
          <motion.div
            initial={{ x: 150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {[
              {
                icon: Mail,
                title: "Support",
                text: "support@mediquick.com",
              },
              {
                icon: Phone,
                title: "Phone",
                text: "+91 98765 43210",
              },
              {
                icon: Clock,
                title: "Office Hours",
                text: "Mon–Sat 9AM–6PM",
              },
              {
                icon: MessageCircle,
                title: "Live Chat",
                text: "Available 24/7 support",
              },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={i}
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.2 }}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    boxShadow: "0px 10px 30px rgba(0,0,0,0.1)",
                  }}
                  className="bg-white p-6 rounded-2xl shadow-md border border-green-100"
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full mb-3">
                    <Icon className="text-green-600" size={20} />
                  </div>

                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm mt-1">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
      <GoToTop />
    </main>
  );
}