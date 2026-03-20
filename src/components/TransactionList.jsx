/* eslint-disable no-unused-vars */
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, User } from "lucide-react";
import Logo from "../assets/logos/logo.png";

export default function TransactionList() {
  // frontend dummy data
  const [transactions] = useState([
    {
      patient_id: "101",
      patient_name: "nikhil",
      medicine_name: "Paracetamol",
      quantity: 2,
      price: 200,
    },
    {
      patient_id: "101",
      patient_name: "nikhil",
      medicine_name: "Ibuprofen",
      quantity: 1,
      price: 100,
    },
    {
      patient_id: "102",
      patient_name: "nani",
      medicine_name: "Amoxicillin",
      quantity: 3,
      price: 300,
    },
  ]);

  // group by patient
  const patientTotals = transactions.reduce((acc, transaction) => {
    if (!acc[transaction.patient_id]) {
      acc[transaction.patient_id] = {
        total: 0,
        patient_name: transaction.patient_name,
        transactions: [],
      };
    }

    acc[transaction.patient_id].total += transaction.price;

    acc[transaction.patient_id].transactions.push({
      medicine_name: transaction.medicine_name,
      quantity: transaction.quantity,
      price: transaction.price / transaction.quantity,
      patient_id: transaction.patient_id,
    });

    return acc;
  }, {});

  return (
    <main className="w-full px-4 md:px-10 py-10 overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-3 mb-10"
      >
        <img src={Logo} alt="logo" className="w-12 h-12" />
        <h1 className="text-2xl font-bold text-green-600">
          MediQuick Transactions
        </h1>
      </motion.div>

      {/* CARDS */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.2 } },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {Object.entries(patientTotals).map(
          ([patient_id, { total, patient_name }], index) => (
            <motion.div
              key={patient_id}
              variants={{
                hidden: { opacity: 0, y: 60 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, y: -6 }}
              className="bg-white rounded-xl shadow-md hover:shadow-2xl border border-green-200 overflow-hidden"
            >
              {/* TOP */}
              <div className="bg-green-700 text-white p-4 flex items-center gap-2">
                <User size={18} />
                <div>
                  <h3 className="text-lg font-semibold">{patient_name}</h3>
                  <p className="text-sm text-gray-200">
                    ID: {patient_id}
                  </p>
                </div>
              </div>

              {/* BODY */}
              <div className="p-4">
                <p className="text-gray-700 font-medium">
                  Total Spending
                </p>
                <p className="text-green-600 text-xl font-bold mt-1">
                  ${total.toFixed(2)}
                </p>
              </div>

              {/* ACTION */}
              <div className="px-4 pb-4 flex justify-end">
                <Link to={`/dashboard/transactions/${patient_id}`}>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-green-600 font-medium hover:text-green-700 transition"
                  >
                    Read More <ArrowRight size={16} />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          )
        )}
      </motion.div>
    </main>
  );
}