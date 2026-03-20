/* eslint-disable react/prop-types */
import { useState } from "react";
import { motion } from "framer-motion";
import { Pill, HeartPulse, Syringe } from "lucide-react";

export default function Medicines({ medicinesData = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // fallback data (frontend only)
  const defaultData = [
    { id: 1, medicine: "Paracetamol", description: "Used for fever & pain relief" },
    { id: 2, medicine: "Aspirin", description: "Reduces pain and inflammation" },
    { id: 3, medicine: "Insulin", description: "Controls blood sugar levels" },
    { id: 4, medicine: "Amoxicillin", description: "Antibiotic for infections" },
    { id: 5, medicine: "Cetirizine", description: "Allergy relief medicine" },
    { id: 6, medicine: "Ibuprofen", description: "Pain reliever and anti-inflammatory" },
  ];

  const data = medicinesData.length > 0 ? medicinesData : defaultData;

  const slidesPerScroll = 4;
  const totalSlides = data.length;

  const previousSlide = () => {
    const newIndex =
      currentIndex === 0
        ? Math.max(totalSlides - slidesPerScroll, 0)
        : currentIndex - slidesPerScroll;

    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const newIndex =
      currentIndex >= totalSlides - slidesPerScroll
        ? 0
        : currentIndex + slidesPerScroll;

    setCurrentIndex(newIndex);
  };

  const getIcon = (index) => {
    const icons = [Pill, HeartPulse, Syringe];
    return icons[index % icons.length];
  };

  return (
    <main className="w-full flex items-center justify-center py-10 px-4 overflow-hidden">
      <div className="relative w-full max-w-7xl">

        {/* LEFT BUTTON */}
        <button
          onClick={previousSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-green-600 text-white p-3 rounded-full z-10 hover:scale-110 transition"
        >
          ‹
        </button>

        {/* SLIDER */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-10"
        >
          {data
            .slice(currentIndex, currentIndex + slidesPerScroll)
            .map((medicine, index) => {
              const Icon = getIcon(index);

              return (
                <motion.div
                  key={medicine.id}
                  whileHover={{ scale: 1.05, y: -6 }}
                  className="bg-white border border-green-200 rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  {/* ICON */}
                  <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full mb-4">
                    <Icon className="text-green-600" size={22} />
                  </div>

                  {/* TITLE */}
                  <h2 className="text-lg font-bold text-green-700">
                    {medicine.medicine}
                  </h2>

                  {/* DESC */}
                  <p className="text-gray-600 mt-2 text-sm">
                    {medicine.description}
                  </p>
                </motion.div>
              );
            })}
        </motion.div>

        {/* RIGHT BUTTON */}
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-green-600 text-white p-3 rounded-full z-10 hover:scale-110 transition"
        >
          ›
        </button>
      </div>
    </main>
  );
}