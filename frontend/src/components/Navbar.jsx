import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Coffee, Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "../context/useCart";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Menu", path: "/menu" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();

  const linkStyle = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-amber-700"
        : "text-stone-600 hover:text-amber-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#fffdf9]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">

        
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#38251d] text-amber-100">
            <Coffee size={21} />
          </div>

          <div>
            <span className="block text-lg font-bold tracking-tight text-[#38251d] sm:text-xl">
              Brew & Bloom
            </span>

            <span className="text-[9px] uppercase tracking-[0.2em] text-stone-500 sm:text-[10px]">
              Coffee & Good Moments
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={linkStyle}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

   
        <div className="hidden items-center gap-4 md:flex">

   
          <Link
            to="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#38251d] transition hover:text-amber-800"
          >
            <span className="relative inline-flex">
              <ShoppingCart size={21} />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-600 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-[#fffdf9]">
                  {cartCount}
                </span>
              )}
            </span>

          </Link>

          <Link
            to="/menu"
            className="rounded-full bg-[#38251d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-800"
          >
            Explore Menu
          </Link>
        </div>

     
        <div className="flex items-center gap-3 md:hidden">

          <Link
            to="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#38251d] transition hover:bg-amber-100"
          >
            <span className="relative inline-flex">
              <ShoppingCart size={23} />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-600 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-[#fffdf9]">
                  {cartCount}
                </span>
              )}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-[#38251d] hover:bg-stone-100"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>


      {isOpen && (
        <div className="border-t border-stone-200 bg-[#fffdf9] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={linkStyle}
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/menu"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-[#38251d] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-amber-800"
            >
              Explore Menu
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
