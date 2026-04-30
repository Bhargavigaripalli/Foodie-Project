 import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { state } = useContext(AppContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#020617]/90 backdrop-blur-md border-b border-gray-800">

      <div className="px-6 md:px-10 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-2xl font-bold text-orange-500">
          Foodie
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 items-center text-gray-300">
          <Link to="/" className="hover:text-orange-500">Home</Link>
          <Link to="/menu" className="hover:text-orange-500">Recipes</Link>
          <Link to="/about" className="hover:text-orange-500">About</Link>
          <Link to="/contact" className="hover:text-orange-500">Contact</Link>

          {/* CART */}
          <Link to="/cart" className="relative text-xl">
            🛒
            {state.cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-orange-500 text-xs px-2 py-[2px] rounded-full text-white">
                {state.cart.length}
              </span>
            )}
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-white"
        >
          ☰
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {menuOpen && (
        <div className="md:hidden bg-[#020617] px-6 pb-4 flex flex-col gap-4 text-gray-300">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/menu" onClick={() => setMenuOpen(false)}>
            Recipes
          </Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>

          {/* CART */}
          <Link
            to="/cart"
            className="flex items-center gap-2"
            onClick={() => setMenuOpen(false)}
          >
            🛒 Cart
            {state.cart.length > 0 && (
              <span className="bg-orange-500 text-xs px-2 py-[2px] rounded-full text-white">
                {state.cart.length}
              </span>
            )}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;