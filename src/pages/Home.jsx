import NavBar from "../components/NavBar";
import HeroImg from "../assets/images/bg-home.png";
import AboutImg from "../assets/images/about-home.png";
import { Link } from "react-router-dom";
import MedicineCategory from "../components/MedicineCategory";
import MedicinesSlider from "../components/MedicinesSlider";
import Footer from "../components/Footer";
import GoToTop from "../components/GoToTop";
import { motion } from "framer-motion";
import { BookOpen, Pill } from "lucide-react";

export default function Home() {
  const medicinesData = [
    { id: 1, medicine: "Paracetamol", description: "Pain relief", category: "General", categoryDescription: "General medicines" },
    { id: 2, medicine: "Insulin", description: "Diabetes control", category: "Diabetes", categoryDescription: "Blood sugar control" },
    { id: 3, medicine: "Aspirin", description: "Heart health", category: "Cardiac", categoryDescription: "Heart medicines" },
    { id: 4, medicine: "Vitamin C", description: "Boost immunity", category: "Immunity", categoryDescription: "Immune support" },
  ];

  return (
    <div className="overflow-x-hidden">
      <main className="w-full">

        {/* HERO */}
        <section
          style={{ backgroundImage: `url(${HeroImg})` }}
          className="w-full min-h-screen bg-cover bg-center relative flex flex-col justify-center items-center"
        >
          <div className="absolute inset-0 bg-black/70"></div>

          <NavBar />

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center px-4 max-w-4xl"
          >
            <h2 className="text-green-400 text-lg tracking-widest animate-pulse">
              Welcome To
            </h2>

            {/* GLOWING TEXT */}
            <motion.h1
              className="text-white font-extrabold text-4xl md:text-6xl mt-4 leading-tight"
              animate={{
                textShadow: [
                  "0px 0px 10px #22c55e",
                  "0px 0px 30px #22c55e",
                  "0px 0px 10px #22c55e",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Pharmacy Management System
            </motion.h1>

            {/* MOVING SUBTEXT */}
            <motion.p
              className="text-gray-300 mt-6 text-lg"
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Fast. Reliable. Smart Healthcare Solutions.
            </motion.p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl shadow-lg"
              >
                Get Started
              </motion.button>

              <motion.p
                whileHover={{ scale: 1.1 }}
                className="text-white cursor-pointer flex items-center gap-2 justify-center"
              >
                Learn More
              </motion.p>
            </div>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section className="w-full py-20 px-4 md:px-12 flex flex-col md:flex-row gap-12 items-center bg-white">
          
          {/* TEXT */}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex-1"
          >
            <h1 className="text-green-900 text-4xl font-bold mb-6">
              Get To Know Us
            </h1>

            <p className="text-gray-700 mb-4 leading-relaxed">
              MediQuick is an advanced Pharmacy Management System designed to streamline
              daily pharmacy operations. From inventory tracking to billing and customer
              management, we bring everything into one smart platform.
            </p>

            <p className="text-gray-700 mb-4 leading-relaxed">
              Our system helps pharmacies reduce errors, improve efficiency, and deliver
              better patient care with real-time insights and automation.
            </p>

            <ul className="text-gray-700 space-y-2 mb-6">
              <li>✔ Smart Inventory Management</li>
              <li>✔ Fast Billing System</li>
              <li>✔ Real-Time Reports & Analytics</li>
              <li>✔ Easy Medicine Search</li>
            </ul>

            <motion.div whileHover={{ scale: 1.1 }}>
              <Link
                to="/about"
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 w-fit"
              >
                Read More <BookOpen size={18} />
              </Link>
            </motion.div>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            initial={{ x: 120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex-1 flex justify-center"
          >
            <motion.img
              src={AboutImg}
              className="rounded-2xl shadow-2xl w-full max-w-md"
              animate={{ y: [0, -20, 0], rotate: [0, 1, -1, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            />
          </motion.div>
        </section>

        {/* MEDICINES */}
        <section className="w-full py-20 px-4 bg-green-100 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -60 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-green-900 text-4xl font-bold mb-12"
          >
            In-Stock Medicines
          </motion.h1>

          <MedicinesSlider medicinesData={medicinesData} />

          <motion.div whileHover={{ scale: 1.15 }} className="mt-8">
            <Link
              to="/medicine-search"
              className="flex items-center gap-2 justify-center bg-green-600 text-white px-6 py-3 rounded-xl shadow-md"
            >
              Explore Medicines <Pill size={18} />
            </Link>
          </motion.div>
        </section>

        {/* CATEGORY */}
        <section className="w-full py-20 px-4 text-center bg-white">
          <motion.h1
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-green-900 text-4xl font-bold mb-12"
          >
            Medicine Categories
          </motion.h1>

          <MedicineCategory medicinesData={medicinesData} />
        </section>

        {/* FOOTER */}
        <Footer />
      </main>

      <GoToTop />
    </div>
  );
}