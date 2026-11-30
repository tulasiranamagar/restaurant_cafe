import { Link } from "react-router-dom";
import { Coffee, MapPin, Phone, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#302119] text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-3 md:px-8">

       
        <div>
          <Link to="/" className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-[#38251d]">
              <Coffee size={23} />
            </div>
            <span className="text-2xl font-bold text-white">
              Brew & Bloom
            </span>
          </Link>

          <p className="max-w-sm text-sm leading-7 text-stone-400">
            Good coffee, warm conversations, and little moments that make
            every day better. Your cozy corner is waiting for you.
          </p>
        </div>

       
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Quick Links
          </h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/" className="transition hover:text-amber-300">Home</Link>
            <Link to="/about" className="transition hover:text-amber-300">About Us</Link>
            <Link to="/menu" className="transition hover:text-amber-300">Our Menu</Link>
            <Link to="/contact" className="transition hover:text-amber-300">Contact</Link>
          </div>
        </div>

       
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Get in Touch
          </h3>

          <div className="flex flex-col gap-4 text-sm text-stone-400">
            <p className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-amber-400" />
              Bharatpur, Nepal
            </p>

            <p className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-amber-400" />
              +977 9800000000
            </p>

            <p className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-amber-400" />
              hello@brewandbloom.com
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Brew & Bloom. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
