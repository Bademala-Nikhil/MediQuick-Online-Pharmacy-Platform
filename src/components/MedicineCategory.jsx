
import { motion } from "framer-motion";
import { Pill, HeartPulse, Syringe, Stethoscope } from "lucide-react";

export default function MedicineCategory({ medicinesData = [] }) {
  // fallback static categories if no data passed
  const defaultCategories = [
    {
      category: "Pain Relief",
      description: "Medicines for reducing pain and inflammation.",
    },
    {
      category: "Cardiac Care",
      description: "Heart-related medicines and treatments.",
    },
    {
      category: "Diabetes",
      description: "Control blood sugar levels effectively.",
    },
    {
      category: "Immunity",
      description: "Boost your immune system and stay healthy.",
    },
  ];

  const uniqueCategoriesMap = new Map();

  medicinesData.forEach((medicine) => {
    if (!uniqueCategoriesMap.has(medicine.category)) {
      uniqueCategoriesMap.set(
        medicine.category,
        medicine.categoryDescription
      );
    }
  });

  const uniqueCategories =
    medicinesData.length > 0
      ? Array.from(uniqueCategoriesMap.entries()).map(
          ([category, description]) => ({
            category,
            description,
          })
        )
      : defaultCategories;

  // icon mapping
  const getIcon = (index) => {
    const icons = [Pill, HeartPulse, Syringe, Stethoscope];
    return icons[index % icons.length];
  };

  return (
    <main className="w-full px-4 md:px-10 py-10 overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: 0.2 },
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {uniqueCategories.map((categoryData, index) => {
          const Icon = getIcon(index);

          return (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 60 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              className="bg-white border border-green-200 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
            >
              {/* ICON */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 mb-4 group-hover:bg-green-600 transition">
                <Icon
                  className="text-green-600 group-hover:text-white transition"
                  size={22}
                />
              </div>

              {/* TITLE */}
              <h1 className="text-gray-800 font-bold text-lg mb-2 group-hover:text-green-700 transition">
                {categoryData.category}
              </h1>

              {/* DESCRIPTION */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {categoryData.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </main>
  );
}