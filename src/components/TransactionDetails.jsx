import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Stethoscope,
  Calendar,
  Pill,
  ArrowLeft,
} from "lucide-react";

const TransactionDetails = () => {
  const { patientID } = useParams();
  const navigate = useNavigate();

  // frontend dummy data
  const [patientTransactions] = useState([
    {
      id: 1,
      patient_id: "101",
      patient_name: "John Doe",
      doctor_name: "Dr. Smith",
      date: "2025-03-10",
      medicine_name: ["Paracetamol", "Ibuprofen"],
      quantity: 2,
      price: 200,
    },
    {
      id: 2,
      patient_id: "102",
      patient_name: "Alice",
      doctor_name: "Dr. Brown",
      date: "2025-03-12",
      medicine_name: ["Amoxicillin"],
      quantity: 1,
      price: 150,
    },
  ]);

  const filteredTransactions = patientTransactions.filter(
    (t) => t.patient_id === patientID
  );

  return (
    <main className="w-full px-4 md:px-10 py-10 overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-green-600">
          Patient Transactions
        </h2>
        <p className="text-gray-600 mt-2">
          Patient ID: {patientID}
        </p>
      </motion.div>

      {/* TRANSACTIONS */}
      {filteredTransactions.length > 0 ? (
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.2 } },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredTransactions.map((transaction, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 60 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, y: -6 }}
              className="bg-white rounded-xl shadow-md hover:shadow-2xl border border-green-200 overflow-hidden"
            >
              {/* TOP */}
              <div className="bg-green-700 text-white p-4">
                <h3 className="text-lg font-semibold">
                  Transaction #{transaction.id}
                </h3>
              </div>

              {/* BODY */}
              <div className="p-4 space-y-2 text-sm">

                <p className="flex items-center gap-2 text-gray-700">
                  <User size={16} className="text-green-600" />
                  {transaction.patient_name}
                </p>

                <p className="flex items-center gap-2 text-gray-700">
                  <Stethoscope size={16} className="text-green-600" />
                  {transaction.doctor_name}
                </p>

                <p className="flex items-center gap-2 text-gray-700">
                  <Calendar size={16} className="text-green-600" />
                  {new Date(transaction.date).toLocaleDateString()}
                </p>

                <div>
                  <h4 className="font-semibold mt-3 mb-1 text-gray-800">
                    Medicines:
                  </h4>

                  <ul className="space-y-1">
                    {(Array.isArray(transaction.medicine_name)
                      ? transaction.medicine_name
                      : [transaction.medicine_name]
                    ).map((med, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-gray-600"
                      >
                        <Pill size={14} className="text-green-500" />
                        {med} — {transaction.quantity} units @ $
                        {(transaction.price / transaction.quantity).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <p className="text-center text-gray-600">
          No transactions found for Patient ID: {patientID}
        </p>
      )}

      {/* BACK BUTTON */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-10 flex justify-center"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition transform hover:scale-105"
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </motion.div>
    </main>
  );
};

export default TransactionDetails;