import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <motion.section
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="py-16 md:py-24 bg-cream"
    >
      <div className="max-w-4xl mx-auto px-5">

        <h2 className="text-3xl md:text-5xl font-heading leading-tight">
          Ready for a New Look?
        </h2>

        <p className="mt-4 text-gray-600">
          Book your appointment today and experience premium salon care.
        </p>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          className="inline-block mt-6 bg-rosegold px-7 py-3 rounded-full font-medium hover:scale-105 transition"
        >
          Book on WhatsApp
        </a>

      </div>
    </motion.section>
  );
}