import { motion } from "framer-motion";
import { FiScissors, FiUser } from "react-icons/fi";
import { GiCrown } from "react-icons/gi";
import { BsStars } from "react-icons/bs";

const services = [
  { icon: <FiScissors size={26} />, title: "Haircut", desc: "Precision cuts for every style." },
  { icon: <BsStars size={26} />, title: "Facial", desc: "Glow-enhancing skincare rituals." },
  { icon: <GiCrown size={26} />, title: "Bridal", desc: "Complete bridal beauty solutions." },
  { icon: <FiUser size={26} />, title: "Grooming", desc: "Sharp and clean modern looks." },
];

export default function ServicesPreview() {
  return (
    <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-16 md:py-24 bg-cream"
        >
      <div className="max-w-7xl mx-auto px-5">

        <h2 className="text-3xl md:text-4xl font-heading text-center mb-12">
          Our Services
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="bg-white rounded-xl p-6 text-center shadow-sm"
            >
              <div className="mb-4 flex justify-center text-rosegold">
                {s.icon}
              </div>
              <h3 className="font-semibold text-lg">{s.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}