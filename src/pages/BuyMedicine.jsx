import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Globe,
  Linkedin,
  Instagram,
  MessageCircle,
} from "lucide-react";

import HeroImg from "../assets/images/bg-home.png";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import GoToTop from "../components/GoToTop";

const BuyMedicine = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const medicine = location.state?.medicine || {
    medicine: "Paracetamol",
    dosage: "500mg",
    price: 50,
    description: "Pain relief medicine",
  };

  const [quantity, setQuantity] = useState(1);
  const totalPrice = (medicine.price || 0) * quantity;

  const handlePurchase = () => {
    if (quantity > 0) {
      alert(
        `Purchased ${quantity} units of ${medicine.medicine} for $${totalPrice}`
      );
      navigate("/dashboard/overview");
    }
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
            Home / Buy Medicines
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
            Purchase Medicines
          </motion.h1>

          <motion.p
            className="text-gray-300 mt-6 text-lg"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Fast • Secure • Reliable
          </motion.p>
        </motion.div>
      </section>

      {/* CONTENT */}
      <section className="py-20 px-4 md:px-10 flex justify-center bg-gray-50">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* LEFT INFO */}
          <motion.div
            initial={{ x: -150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-green-900">
              Easy & Smart Purchase
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed">
              Buy medicines quickly with our smart system. Manage quantities,
              view real-time pricing, and complete your purchase securely within seconds.
            </p>

            {/* ICONS */}
            <div className="flex gap-4 flex-wrap">
              {[Github, Globe, Linkedin, Instagram, MessageCircle].map(
                (Icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.25, y: -6 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md hover:bg-green-600 hover:text-white transition"
                  >
                    <Icon size={20} />
                  </motion.div>
                )
              )}
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ x: 150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100"
          >
            <motion.h2
              className="text-3xl font-bold mb-4 text-green-700"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {medicine.medicine}
            </motion.h2>

            <p className="mt-2"><strong>Dosage:</strong> {medicine.dosage}</p>
            <p><strong>Price:</strong> ${medicine.price}</p>

            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              {medicine.description}
            </p>

            {/* QUANTITY */}
            <div className="mt-6">
              <label className="font-semibold">Quantity</label>

              <motion.input
                whileFocus={{ scale: 1.05 }}
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
              />
            </div>

            {/* TOTAL */}
            <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <motion.p
                key={totalPrice}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold text-green-600"
              >
                Total: ${totalPrice.toFixed(2)}
              </motion.p>

              <motion.button
                whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px #22c55e" }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePurchase}
                className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition"
              >
                Purchase Now
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
      <GoToTop />
    </main>
  );
};

export default BuyMedicine;