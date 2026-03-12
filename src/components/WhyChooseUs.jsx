import { motion } from "framer-motion";
import { FiShield, FiAward, FiUsers, FiSmile } from "react-icons/fi";

const points = [
  { icon: <FiAward size={26} />, title: "Expert Stylists" },
  { icon: <FiShield size={26} />, title: "Hygienic Environment" },
  { icon: <FiUsers size={26} />, title: "Premium Products" },
  { icon: <FiSmile size={26} />, title: "Happy Clients" },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-heading mb-12"
        >
          Why Choose Us
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-4">
          {points.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-cream rounded-xl p-6"
            >
              <div className="flex justify-center text-rosegold mb-4">
                {p.icon}
              </div>
              <h3 className="font-semibold">{p.title}</h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}