import Layout from "../layout/Layout";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { FiMapPin, FiPhone, FiClock } from "react-icons/fi";

export default function Contact() {
    useEffect(() => {
    document.title = "Salon Luxe | Contact";
    }, []);
  return (
    <Layout>
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-5">

          {/* QUICK STRIP */}
          <div className="text-center text-sm text-gray-600 mb-10">
            Walk-ins welcome • Parking available • Unisex salon
          </div>

          {/* HEADER */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-heading mb-4">
              Visit Us
            </h1>
            <p className="text-gray-600">
              Walk in or book your appointment anytime.
            </p>
          </div>

          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-10"
            >

              <div className="flex gap-4">
                <FiMapPin className="text-rosegold text-2xl mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">Address</h3>
                  <p className="text-gray-600">
                    Salon Luxe, Main Road, Bangalore, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <FiPhone className="text-rosegold text-2xl mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <p className="text-gray-600">+91 XXXXX XXXXX</p>
                </div>
              </div>

              <div className="flex gap-4">
                <FiClock className="text-rosegold text-2xl mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">Working Hours</h3>
                  <p className="text-gray-600">
                    Mon – Sun: 10:00 AM – 9:00 PM
                  </p>
                </div>
              </div>

              {/* CTA */}
              <a
                href="https://wa.me/91XXXXXXXXXX"
                className="inline-block bg-rosegold text-white px-8 py-3 rounded-full hover:scale-105 transition"
              >
                Book on WhatsApp
              </a>

            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >

              {/* MAP */}
              <div className="rounded-xl overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps?q=Bangalore&output=embed"
                  className="w-full h-[420px] border-0"
                  loading="lazy"
                />
              </div>

              {/* SOCIAL PROOF */}
              <div className="text-center text-gray-600">
                ⭐ 4.8 Rating • Loved by 500+ Clients
              </div>

            </motion.div>

          </div>

          {/* FAQ */}
          <div className="mt-24 max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-heading mb-6">Quick Questions</h2>

            <div className="space-y-4 text-gray-600">
              <p><b>Do you accept walk-ins?</b> Yes, subject to availability.</p>
              <p><b>Is booking required?</b> Recommended for weekends.</p>
              <p><b>Is parking available?</b> Yes, nearby parking available.</p>
            </div>
          </div>

        </div>
      </section>
    </Layout>
  );
}