/* eslint-disable react/no-unescaped-entities */
import { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, Users, ShoppingCart } from "lucide-react";

function Overview() {
  // frontend dummy data
  const [transactionData] = useState([
    { price: 120, patient_name: "John" },
    { price: 200, patient_name: "Alice" },
    { price: 80, patient_name: "John" },
    { price: 150, patient_name: "David" },
  ]);

  const totalTransactions = transactionData.length;

  const totalSales = transactionData
    .reduce((acc, item) => acc + item.price, 0)
    .toLocaleString();

  const totalPatients = new Set(
    transactionData.map((t) => t.patient_name)
  ).size;

  const cards = [
    {
      title: "Total Transactions",
      value: totalTransactions,
      icon: ShoppingCart,
    },
    {
      title: "Total Sales",
      value: `$${totalSales}`,
      icon: DollarSign,
    },
    {
      title: "Total Patients",
      value: totalPatients,
      icon: Users,
    },
  ];

  return (
    <main className="w-full px-4 md:px-10 py-10 overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-lg p-6 rounded-xl border border-green-200 text-center"
      >
        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Welcome to MediQuick Dashboard
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Track your sales, patients, and transactions in one place. Stay organized and make better decisions for your pharmacy.
        </p>
      </motion.div>

      {/* CARDS */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: 0.2 },
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
      >
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 60 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, y: -6 }}
              className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-green-200 p-6 cursor-pointer"
            >
              {/* ICON */}
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full mb-4">
                <Icon className="text-green-600" size={22} />
              </div>

              {/* TITLE */}
              <h2 className="text-gray-700 font-semibold mb-2">
                {card.title}
              </h2>

              {/* VALUE */}
              <p className="text-2xl font-bold text-green-600">
                {card.value}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </main>
  );
}

export default Overview;