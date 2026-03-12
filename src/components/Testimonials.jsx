import { motion } from "framer-motion";

const data = [
  {
    name: "Ananya Sharma",
    text: "Absolutely loved the service. Professional and premium experience!",
  },
  {
    name: "Riya Mehta",
    text: "Best salon I’ve visited. Highly recommend their bridal services.",
  },
  {
    name: "Kavya Nair",
    text: "Clean space, skilled staff and amazing results every time.",
  },
];

export default function Testimonials() {
  return (
    <motion.section
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="py-16 md:py-24 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-5 text-center">

        <h2 className="text-3xl md:text-4xl font-heading mb-12">
          What Clients Say
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {data.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <p className="text-gray-600 italic">“{t.text}”</p>
              <h4 className="mt-4 font-semibold">{t.name}</h4>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}