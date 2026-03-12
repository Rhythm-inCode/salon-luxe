import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  "https://images.unsplash.com/photo-1595475884562-073c30d45670",
  "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388",
  "https://images.unsplash.com/photo-1580618672591-eb180b1a973f",
  "https://images.unsplash.com/photo-1600948836101-f9ffda59d250",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f",
];

export default function GalleryPreview() {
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
          Our Work
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="overflow-hidden rounded-xl"
            >
              <img
                src={img}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}