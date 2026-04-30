 import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { state } = useContext(AppContext);

  return (
    <nav className="sticky top-0 z-50 bg-[#020617]/90 backdrop-blur-md px-10 py-4 flex justify-between items-center border-b border-gray-800">

      {/* LOGO */}
      <h1 className="text-2xl font-bold text-orange-500">
        Foodie
      </h1>

      {/* LINKS */}
      <div className="flex gap-8 items-center text-gray-300">
        <Link to="/" className="hover:text-orange-500 transition">
          Home
        </Link>

        <Link to="/menu" className="hover:text-orange-500 transition">
          Recipes
        </Link>

        <Link to="/about" className="hover:text-orange-500 transition">
          About
        </Link>

        <Link to="/contact" className="hover:text-orange-500 transition">
          Contact
        </Link>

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
    </nav>
  );
};

export default Navbar;