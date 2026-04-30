 import { useEffect, useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import { foodData } from "../data/foodData";
import FoodCard from "../components/FoodCard";
import { AppContext } from "../context/AppContext";

const Menu = () => {
  const location = useLocation();
  const { state } = useContext(AppContext);

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
 
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category");

    const data = Array.isArray(foodData) ? foodData : [];

    if (category) {
      setItems(data.filter((item) => item.category === category));
    } else {
      setItems(data);
    }
  }, [location.search]);
 
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  
  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const count = state.cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (
    <div className="container mx-auto py-10 px-4">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold text-white">
          Our Menu  
        </h1>

        <div className="text-white">
            {count} items | ₹{total}
        </div>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-6 px-4 py-2 rounded bg-[#0f172a] text-white border border-gray-700 focus:outline-none"
      />

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>

    </div>
  );
};

export default Menu;