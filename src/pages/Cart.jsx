 import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { state, dispatch } = useContext(AppContext);
  const navigate = useNavigate();

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="p-6 min-h-screen bg-[#0b0f19] text-white">

      <h1 className="text-3xl font-bold mb-6">Cart 🛒</h1>

      {state.cart.length === 0 ? (
        <p className="text-gray-400">No items in cart</p>
      ) : (
        <>
          {state.cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-4 p-4 border border-white/10 rounded-lg bg-[#0f172a]"
            >
              {/* LEFT */}
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-400">₹{item.price}</p>

                {/* QTY */}
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      dispatch({ type: "DECREASE_QTY", payload: item.id })
                    }
                    className="bg-red-500 px-2 rounded"
                  >
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button
                    onClick={() =>
                      dispatch({ type: "INCREASE_QTY", payload: item.id })
                    }
                    className="bg-green-500 px-2 rounded"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* REMOVE */}
              <button
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FROM_CART",
                    payload: item.id,
                  })
                }
                className="bg-red-600 px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          {/* TOTAL + CHECKOUT */}
          <div className="mt-6 flex justify-between items-center">
            <h2 className="text-xl font-bold">
              Total: ₹{total}
            </h2>

            <button
              onClick={() => navigate("/checkout")}
              className="bg-orange-500 px-6 py-3 rounded hover:bg-orange-600"
            >
              Confirm Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;