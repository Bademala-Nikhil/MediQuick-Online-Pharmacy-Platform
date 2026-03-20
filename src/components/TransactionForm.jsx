/* eslint-disable react/no-unescaped-entities */
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Stethoscope, Hash, Pill } from "lucide-react";

const TransactionForm = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const medicine = location.state?.medicine || {
    medicine: "Paracetamol",
    dosage: "500mg",
    price: 50,
    description: "Pain relief medicine",
  };

  const [medicineName] = useState(medicine.medicine);
  const [quantity, setQuantity] = useState(1);
  const [patientName, setPatientName] = useState("");
  const [patientID, setPatientID] = useState("");
  const [doctorName, setDoctorName] = useState("");

  // 💳 PAYMENT STATES
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const totalPrice = (medicine.price || 0) * quantity;

  const handlePurchase = () => {
    if (!quantity || !patientName || !patientID || !doctorName) {
      alert("Please fill in all fields.");
      return;
    }

    // PAYMENT VALIDATION
    if (paymentMethod === "upi" && !upiId) {
      alert("Please enter UPI ID");
      return;
    }

    if (paymentMethod === "card" && (!cardNumber || !expiry || !cvv)) {
      alert("Please fill card details");
      return;
    }

    const transactionData = {
      medicine_name: medicineName,
      quantity,
      price: totalPrice,
      date: new Date().toISOString().split("T")[0],
      patient_name: patientName,
      patient_id: patientID,
      doctor_name: doctorName,
      payment_method: paymentMethod,
      upi_id: upiId,
    };

    console.log("Transaction Saved:", transactionData);

    alert(`Payment Successful via ${paymentMethod.toUpperCase()}`);
    navigate("/dashboard/overview");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex justify-center items-center px-4 py-10">

      {/* FORM CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 80 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 border"
      >

        {/* MEDICINE INFO */}
        <div className="mb-6 border-b pb-4">
          <h2 className="text-2xl font-bold text-green-600 flex items-center gap-2">
            <Pill size={22} /> {medicineName}
          </h2>
          <p className="text-gray-600 mt-2">
            <strong>Dosage:</strong> {medicine.dosage}
          </p>
          <p className="text-gray-600">
            <strong>Price:</strong> ${medicine.price}
          </p>
          <p className="text-gray-500 text-sm mt-1">
            {medicine.description}
          </p>
        </div>

        {/* INPUTS */}
        <div className="space-y-5">

          {/* Quantity */}
          <motion.input
            whileFocus={{ scale: 1.05 }}
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            placeholder="Quantity"
          />

          {/* Patient Name */}
          <div>
            <label className="flex items-center gap-2 font-medium">
              <User size={16} /> Patient Name
            </label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Patient ID */}
          <div>
            <label className="flex items-center gap-2 font-medium">
              <Hash size={16} /> Patient ID
            </label>
            <input
              type="text"
              value={patientID}
              onChange={(e) => setPatientID(e.target.value)}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Doctor */}
          <div>
            <label className="flex items-center gap-2 font-medium">
              <Stethoscope size={16} /> Doctor Name
            </label>
            <input
              type="text"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* 💳 PAYMENT SECTION */}
          <div className="border-t pt-5">
            <h2 className="text-lg font-semibold text-green-600 mb-3">
              Payment Method
            </h2>

            <div className="flex flex-wrap gap-3">
              {["upi", "card", "cash"].map((method) => (
                <motion.button
                  key={method}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setPaymentMethod(method)}
                  className={`px-4 py-2 rounded-lg border ${
                    paymentMethod === method
                      ? "bg-green-600 text-white"
                      : "bg-white"
                  }`}
                >
                  {method.toUpperCase()}
                </motion.button>
              ))}
            </div>

            {/* UPI */}
            {paymentMethod === "upi" && (
              <motion.input
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                type="text"
                placeholder="Enter UPI ID (example@upi)"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full mt-4 p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
              />
            )}

            {/* CARD */}
            {paymentMethod === "card" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 space-y-3"
              >
                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full p-3 border rounded-lg"
                />

                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-1/2 p-3 border rounded-lg"
                  />

                  <input
                    type="password"
                    placeholder="CVV"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-1/2 p-3 border rounded-lg"
                  />
                </div>
              </motion.div>
            )}

            {/* CASH */}
            {paymentMethod === "cash" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 text-gray-600"
              >
                Pay directly at the pharmacy counter.
              </motion.p>
            )}
          </div>
        </div>

        {/* TOTAL + BUTTON */}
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
            whileHover={{
              scale: 1.1,
              boxShadow: "0px 0px 20px #22c55e",
            }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePurchase}
            className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition"
          >
            Pay & Purchase
          </motion.button>
        </div>
      </motion.div>
    </main>
  );
};

export default TransactionForm;