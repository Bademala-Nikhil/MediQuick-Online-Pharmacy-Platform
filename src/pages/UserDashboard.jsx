import { Link, Route, Routes, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import GoToTop from "../components/GoToTop";
import DashboardNavBar from "../components/DashboardNavBar";
import Overview from "../components/Overview";
import Transactions from "../components/Transactions";
import TransactionDetails from "../components/TransactionDetails";
import NewMedicines from "../components/AddMedicines";
import TransactionForm from "../components/TransactionForm";

export default function UserDashBoard() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Overview", path: "/dashboard/overview" },
    { name: "Transactions", path: "/dashboard/transactions" },
    { name: "Add Medicine", path: "/dashboard/new-medicines" },
  ];

  const isActive = (path) => location.pathname.includes(path);

  return (
    <main className="bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen flex overflow-x-hidden">

      {/* MOBILE MENU BUTTON */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button onClick={() => setOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* OVERLAY (MOBILE) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black z-30 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <AnimatePresence>
        {(open || window.innerWidth >= 768) && (
          <motion.div
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="fixed md:relative z-40 w-64 h-full bg-white shadow-xl flex flex-col border-r"
          >
            {/* CLOSE BUTTON MOBILE */}
            <div className="md:hidden flex justify-end p-4">
              <X onClick={() => setOpen(false)} className="cursor-pointer" />
            </div>

            {/* TITLE */}
            <div className="px-6 py-6">
              <h1 className="text-2xl font-bold text-green-600">
                Dashboard
              </h1>
              <p className="text-sm text-gray-500">
                Manage your pharmacy
              </p>
            </div>

            {/* LINKS */}
            <div className="flex flex-col gap-2 px-4 mt-4">
              {links.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={`relative block px-4 py-3 rounded-xl transition font-medium ${
                      isActive(link.path)
                        ? "text-white"
                        : "text-gray-700 hover:bg-green-100"
                    }`}
                  >
                    {/* ACTIVE BACKGROUND ANIMATION */}
                    {isActive(link.path) && (
                      <motion.span
                        layoutId="activeLink"
                        className="absolute inset-0 bg-green-600 rounded-xl -z-10"
                        transition={{ type: "spring", stiffness: 200 }}
                      />
                    )}

                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* TOP NAV */}
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full flex justify-center mt-6 px-4"
        >
          <div className="w-full max-w-5xl bg-white/70 backdrop-blur-lg text-green-700 rounded-full shadow-lg flex justify-center items-center py-3 border">
            <DashboardNavBar />
          </div>
        </motion.div>

        {/* CONTENT */}
        <div className="flex-1 p-4 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
              <Routes>
                <Route path="overview" element={<Overview />} />
                <Route path="transactions" element={<Transactions />} />
                <Route path="new-medicines" element={<NewMedicines />} />
                <Route path="transactions/add" element={<TransactionForm />} />
                <Route
                  path="transactions/:patientID"
                  element={<TransactionDetails />}
                />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <GoToTop />
    </main>
  );
}