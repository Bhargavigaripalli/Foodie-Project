 import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const FoodCard = ({ item }) => {
  const { state, dispatch } = useContext(AppContext);

  const cartItem = state.cart.find((i) => i.id === item.id);

  return (
    <div className="bg-[#0f172a] rounded-2xl p-3 shadow-lg">

      {/* IMAGE */}
      <img
        src={item.img}
        alt={item.name}
        className="w-full h-40 object-cover rounded-lg"
      />

      {/* DETAILS */}
      <h2 className="text-white text-lg mt-2">{item.name}</h2>
      <p className="text-gray-400">₹{item.price}</p>

      {/* RIGHT SIDE BUTTON */}
      <div className="flex justify-end mt-3">
        {!cartItem ? (
          <button
            onClick={() =>
              dispatch({ type: "ADD_TO_CART", payload: item })
            }
            className="bg-orange-500 px-4 py-1 rounded text-white"
          >
            Add
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                dispatch({ type: "DECREASE_QTY", payload: item.id })
              }
              className="bg-red-500 px-2 rounded text-white"
            >
              -
            </button>

            <span className="text-white">{cartItem.qty}</span>

            <button
              onClick={() =>
                dispatch({ type: "INCREASE_QTY", payload: item.id })
              }
              className="bg-green-500 px-2 rounded text-white"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodCard;