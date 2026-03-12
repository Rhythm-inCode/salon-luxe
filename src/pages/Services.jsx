import Layout from "../layout/Layout";
import { motion } from "framer-motion";
import { useEffect } from "react";

const categories = [
  {
    title: "Hair Services",
    items: [
      { name: "Haircut & Styling", desc: "Precision cuts tailored to your face shape.", price: "₹500+", time: "45 mins" },
      { name: "Hair Spa", desc: "Deep nourishment for smooth, healthy hair.", price: "₹1200+", time: "60 mins" },
      { name: "Hair Coloring", desc: "Premium shades with long-lasting finish.", price: "₹2500+", time: "90 mins" },
    ],
  },
  {
    title: "Skin Services",
    items: [
      { name: "Facial Treatment", desc: "Glow-enhancing skincare rituals.", price: "₹1500+", time: "60 mins" },
      { name: "Cleanup", desc: "Gentle cleansing for fresh skin.", price: "₹800+", time: "40 mins" },
    ],
  },
  {
    title: "Bridal",
    items: [
      { name: "Bridal Makeup", desc: "Complete bridal beauty experience.", price: "₹8000+", time: "2 hrs" },
      { name: "Bridal Hair Styling", desc: "Elegant styles for your special day.", price: "₹3000+", time: "60 mins" },
    ],
  },
  {
    title: "Grooming",
    items: [
      { name: "Beard Grooming", desc: "Sharp and modern finishing.", price: "₹400+", time: "30 mins" },
      { name: "Shave", desc: "Smooth traditional shave.", price: "₹300+", time: "25 mins" },
    ],
  },
];

export default function Services() {
    useEffect(() => {
    document.title = "Salon Luxe | Services";
    }, []);
  return (
    <Layout>
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-5">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-heading mb-4">
              Our Services
            </h1>
            <p className="text-gray-600">
              Premium salon care tailored for your style, comfort and confidence.
            </p>
          </motion.div>

          {/* Categories */}
          <div className="space-y-16">
            {categories.map((cat, ci) => (
              <div key={ci}>

                {/* Category Title */}
                <h2 className="text-2xl font-heading mb-6">{cat.title}</h2>

                {/* Cards */}
                <div className="grid gap-6 md:grid-cols-2">
                  {cat.items.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg">{s.name}</h3>
                          <p className="text-sm text-gray-500 mt-1">{s.desc}</p>
                        </div>
                        <span className="text-rosegold font-semibold">{s.price}</span>
                      </div>

                      <div className="border-t mt-4 pt-3 flex justify-between text-sm text-gray-500">
                        <span>{s.time}</span>
                        <a
                          href="https://wa.me/91XXXXXXXXXX"
                          className="text-rosegold font-medium hover:underline"
                        >
                          Book →
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>

              </div>
            ))}
          </div>

          {/* Mid CTA */}
          <div className="text-center mt-20">
            <p className="text-gray-600 mb-4">Not sure what suits you best?</p>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="inline-block bg-rosegold text-white px-8 py-3 rounded-full hover:scale-105 transition"
            >
              Chat on WhatsApp
            </a>
          </div>

        </div>
      </section>
    </Layout>
  );
}