/* eslint-disable react/no-unescaped-entities */
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Github,
  Globe,
  Linkedin,
  Instagram,
  MessageCircle,
  Pill,
  ShoppingCart,
} from "lucide-react";

import HeroImg from "../assets/images/bg-home.png";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import GoToTop from "../components/GoToTop";

export default function MedicineSearch() {
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [units, setUnits] = useState("");
  const [filteredMedicines, setFilteredMedicines] = useState([]);

  const searchResultsRef = useRef(null);
  const navigate = useNavigate();

  const medicines = [
    { id: 1, medicine: "Paracetamol", dosage: "500mg", units: "10", price: 50 },
    { id: 2, medicine: "Ibuprofen", dosage: "200mg", units: "20", price: 80 },
    { id: 3, medicine: "Insulin", dosage: "10ml", units: "1", price: 300 },
    { id: 4, medicine: "Vitamin C", dosage: "1000mg", units: "30", price: 120 },
  ];

  // SEARCH
  const handleSearchSubmit = () => {
    const results = medicines.filter((med) => {
      return (
        med.medicine.toLowerCase().includes(medicineName.toLowerCase()) &&
        med.dosage.toLowerCase().includes(dosage.toLowerCase()) &&
        med.units.toLowerCase().includes(units.toLowerCase())
      );
    });

    setFilteredMedicines(results);

    setTimeout(() => {
      searchResultsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  // 🔥 FIXED: Always navigate to Transaction Form
  const handleBuyNowClick = (medicine) => {
    navigate("/dashboard/transactions/add", { state: { medicine } });
  };

  const clearSearch = () => {
    setMedicineName("");
    setDosage("");
    setUnits("");
    setFilteredMedicines([]);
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
            Home / Medicines
          </p>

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
            Search Medicines
          </motion.h1>

          <motion.p
            className="text-gray-300 mt-6 text-lg"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Find what you need instantly
          </motion.p>
        </motion.div>
      </section>

      {/* SEARCH */}
      <section className="py-20 px-4 md:px-10 flex justify-center bg-gray-50">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* LEFT */}
          <motion.div
            initial={{ x: -150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-green-900">
              Smart Medicine Search
            </h2>

            <p className="text-gray-700 text-lg">
              Quickly search medicines and purchase instantly with smooth experience.
            </p>

            <div className="flex gap-4 flex-wrap">
              {[Github, Globe, Linkedin, Instagram, MessageCircle].map(
                (Icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.25, y: -6 }}
                    className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md hover:bg-green-600 hover:text-white"
                  >
                    <Icon size={20} />
                  </motion.div>
                )
              )}
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{ x: 150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border space-y-5"
          >
            <input
              type="text"
              placeholder="Medicine name"
              value={medicineName}
              onChange={(e) => setMedicineName(e.target.value)}
              className="w-full p-3 border rounded-lg"
            />

            <input
              type="text"
              placeholder="Dosage"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              className="w-full p-3 border rounded-lg"
            />

            <input
              type="text"
              placeholder="Units"
              value={units}
              onChange={(e) => setUnits(e.target.value)}
              className="w-full p-3 border rounded-lg"
            />

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.08 }}
                onClick={handleSearchSubmit}
                className="flex-1 bg-green-600 text-white py-3 rounded-xl"
              >
                Search
              </motion.button>

              <button
                onClick={clearSearch}
                className="bg-gray-600 text-white px-5 rounded-xl"
              >
                Clear
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RESULTS */}
      <section ref={searchResultsRef} className="px-4 md:px-10 pb-20">
        {filteredMedicines.length > 0 && (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredMedicines.map((medicine) => (
              <motion.div
                key={medicine.id}
                whileHover={{ scale: 1.08 }}
                className="bg-white p-6 rounded-2xl shadow-md border"
              >
                <h3 className="text-xl font-bold text-green-700 flex items-center gap-2">
                  <Pill size={20} /> {medicine.medicine}
                </h3>

                <p className="mt-3">Dosage: {medicine.dosage}</p>
                <p>Units: {medicine.units}</p>

                <p className="font-bold text-green-600 mt-2 text-lg">
                  ${medicine.price}
                </p>

                {/* BUTTONS */}
                <div className="flex gap-3 mt-4">

                  {/* ADD TO CART */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex-1 border border-green-600 text-green-600 py-2 rounded-xl flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={16} />
                    Cart
                  </motion.button>

                  {/* BUY NOW */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleBuyNowClick(medicine)}
                    className="flex-1 bg-green-600 text-white py-2 rounded-xl flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={16} />
                    Buy
                  </motion.button>

                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      <Footer />
      <GoToTop />
    </main>
  );
}