import Layout from "../layout/Layout";
import { motion } from "framer-motion";
import { useState } from "react";
import { useEffect } from "react";

const images = [
  { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=800&q=80", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1595475884562-073c30d45670?auto=format&fit=crop&w=800&q=80", span: "" },
  { src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80", span: "" },
  { src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80", span: "" },
  { src: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=800&q=80", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80", span: "" },
];

export default function Gallery() {
  const [activeImg, setActiveImg] = useState(null);
  useEffect(() => {
    document.title = "Salon Luxe | Gallery";
   }, []);

  return (
    <Layout>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">

          {/* HEADER */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-heading mb-4">
              Our Work
            </h1>
            <p className="text-gray-600">
              Real transformations. Real confidence.
            </p>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] gap-6 relative">

            {/* GAP TEXT */}
            <span className="absolute top-[22%] left-[6%] text-[80px] font-heading text-black/15 select-none pointer-events-none">
              STYLE
            </span>

            <span className="absolute bottom-[18%] right-[6%] text-[70px] font-heading text-black/15 select-none pointer-events-none">
              MODERN
            </span>

            {images.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ opacity: 0.9 }}
                onClick={() => setActiveImg(img.src)}
                className={`cursor-pointer overflow-hidden rounded-xl ${img.span}`}
              >
                <img
                  src={img.src}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* MODAL */}
      {activeImg && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setActiveImg(null)}
        >
          <img
            src={activeImg}
            loading="lazy"
            className="max-h-[85%] max-w-[85%] rounded-lg"
          />
        </div>
      )}
    </Layout>
  );
}