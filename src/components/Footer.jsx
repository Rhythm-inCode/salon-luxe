import { FiInstagram, FiFacebook, FiMapPin, FiPhone } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-5">

        {/* MAIN WRAP */}
        <div className="grid gap-14 mb-16">

          {/* BRAND */}
          <div className="max-w-sm">
            <h2 className="font-heading text-4xl tracking-widest mb-4">
              <span className="text-white">SALON</span>{" "}
              <span className="text-rosegold">LUXE</span>
            </h2>

            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              A premium unisex salon delivering modern grooming,
              skin and hair services with comfort and style.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-4 mt-5 text-xl">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-rosegold transition"
              >
                <FiInstagram />
              </a>

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-rosegold transition"
              >
                <FiFacebook />
              </a>
            </div>
          </div>

          {/* LOWER GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">

            {/* QUICK LINKS */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>

              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li><Link to="/services" className="hover:text-white">Services</Link></li>
                <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>

            {/* SERVICES */}
            <div>
              <h3 className="font-semibold mb-4">Services</h3>

              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li><Link to="/services">Haircut & Styling</Link></li>
                <li><Link to="/services">Skin Treatments</Link></li>
                <li><Link to="/services">Bridal Services</Link></li>
                <li><Link to="/services">Grooming</Link></li>
              </ul>
            </div>

            {/* CONTACT */}
            <div className="col-span-2 md:col-span-1">
              <h3 className="font-semibold mb-4">Contact</h3>

              <div className="space-y-2 text-gray-400 text-sm md:text-base max-w-xs">

                {/* ADDRESS */}
                <a
                  href="https://maps.google.com/?q=Bangalore"
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-3 items-start hover:text-white"
                >
                  <FiMapPin className="mt-1 text-rosegold" />
                  <p>Salon Luxe, Main Road, Bangalore</p>
                </a>

                {/* PHONE */}
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="flex gap-3 items-center hover:text-white"
                >
                  <FiPhone className="text-rosegold" />
                  <p>+91 XXXXX XXXXX</p>
                </a>

                {/* WHATSAPP */}
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 w-fit bg-rosegold text-white px-5 py-2 rounded-full text-xs hover:scale-105 transition"
                >
                  Book on WhatsApp
                </a>

              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 pt-6 text-center text-xs md:text-sm text-gray-500">
          © {new Date().getFullYear()} Salon Luxe. All rights reserved.
        </div>

      </div>
    </footer>
  );
}