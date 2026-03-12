import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-cream/90 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        {/* Logo */}
<h1 className="font-heading text-2xl md:text-3xl tracking-widest">
  <span className="text-charcoal">SALON</span>{" "}
  <span className="text-rosegold drop-shadow-[0_0_8px_rgba(212,163,115,0.5)]">
    LUXE
  </span>
</h1>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 font-medium">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Mobile Icon */}
        <div className="md:hidden">
            {open ? (
            <FiX onClick={() => setOpen(false)} />
            ) : (
            <FiMenu onClick={() => setOpen(true)} />
            )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-cream px-5 pb-5 flex flex-col gap-4">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
          <Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}