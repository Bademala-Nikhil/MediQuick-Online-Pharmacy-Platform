/* eslint-disable react/no-unescaped-entities */
import NavBar from "../components/NavBar";
import HeroImg from "../assets/images/bg-home.png";
import AboutImg from "../assets/images/about-home.png";
import MissionImg from "../assets/images/mssn-1.jpg";
import OfferImg from "../assets/images/offr-1.jpg";
import WhyChooseUSImg from "../assets/images/whychoose.png";
import SustainabilityImg from "../assets/images/abt-2.png";
import Footer from "../components/Footer";
import GoToTop from "../components/GoToTop";
import { motion } from "framer-motion";

export default function About() {
  const sections = [
    {
      title: "Get To Know Us",
      text: "MediQuick is a modern Pharmacy Management System designed to simplify and automate pharmacy workflows. From managing stock levels to handling prescriptions and billing, our platform ensures everything runs smoothly and efficiently. We aim to reduce manual errors and allow pharmacists to focus more on patient care.",
      img: AboutImg,
      reverse: false,
    },
    {
      title: "Our Mission",
      text: "Our mission is to empower pharmacies with smart technology that enhances productivity, accuracy, and healthcare delivery. We strive to build solutions that are reliable, fast, and easy to use while ensuring better patient outcomes through digital innovation.",
      img: MissionImg,
      reverse: true,
    },
    {
      title: "What We Offer",
      text: "We provide a complete solution including inventory management, billing systems, medicine tracking, prescription handling, and advanced analytics. Our system gives real-time insights that help pharmacies make better decisions and improve operational efficiency.",
      img: OfferImg,
      reverse: false,
    },
    {
      title: "Why Choose Us",
      text: "MediQuick stands out with its user-friendly interface, powerful features, and scalability. Whether you run a small pharmacy or a large chain, our system adapts to your needs while maintaining high security and performance standards.",
      img: WhyChooseUSImg,
      reverse: true,
    },
    {
      title: "Sustainability Practices",
      text: "We are committed to eco-friendly practices by reducing paper usage through digital records and promoting sustainable healthcare operations. Our platform supports a greener future while maintaining efficiency and innovation.",
      img: SustainabilityImg,
      reverse: false,
    },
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
            className="relative z-10 text-center px-4"
          >
            <p className="text-green-400 tracking-widest animate-pulse">
              Home / About
            </p>

            {/* GLOWING TITLE */}
            <motion.h1
              className="text-white text-4xl md:text-6xl font-extrabold mt-4"
              animate={{
                textShadow: [
                  "0px 0px 10px #22c55e",
                  "0px 0px 35px #22c55e",
                  "0px 0px 10px #22c55e",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Who We Are
            </motion.h1>

            <motion.p
              className="text-gray-300 mt-6 text-lg"
              animate={{ x: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Transforming Pharmacy Management with Smart Technology
            </motion.p>
          </motion.div>
        </section>

        {/* SECTIONS */}
        {sections.map((section, i) => (
          <section
            key={i}
            className={`w-full py-20 px-4 md:px-12 flex flex-col ${
              section.reverse ? "md:flex-row-reverse" : "md:flex-row"
            } items-center gap-12 ${
              i % 2 === 1 ? "bg-green-50" : "bg-white"
            }`}
          >
            {/* TEXT */}
            <motion.div
              initial={{ x: section.reverse ? 150 : -150, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h1 className="text-green-900 text-3xl md:text-4xl font-bold mb-6">
                {section.title}
              </h1>

              <p className="text-gray-700 leading-relaxed text-lg">
                {section.text}
              </p>
            </motion.div>

            {/* IMAGE */}
            <motion.div
              initial={{ x: section.reverse ? -150 : 150, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex-1 flex justify-center"
            >
              <motion.img
                src={section.img}
                className="rounded-2xl shadow-2xl w-full max-w-md"
                whileHover={{ scale: 1.08, rotate: 1 }}
                animate={{ y: [0, -15, 0] }}
                transition={{
                  y: { repeat: Infinity, duration: 4 },
                  hover: { duration: 0.3 },
                }}
              />
            </motion.div>
          </section>
        ))}

        {/* FOOTER */}
        <Footer />
      </main>

      <GoToTop />
    </div>
  );
}