 import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";

const Receipt = () => {
  const { state: order } = useLocation();
  const navigate = useNavigate();
  const { dispatch } = useContext(AppContext);

  
  useEffect(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  if (!order) return <p className="text-white">No order found</p>;

  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center px-4">

      <div className="bg-[#0f172a] border border-white/10 backdrop-blur-xl rounded-2xl p-8 w-full max-w-md shadow-2xl text-white">

         
        <h1 className="text-3xl font-bold text-center mb-4">
          Order Successful  
        </h1>

        <p className="text-center text-green-400 mb-6">
          Thank you for your order!
        </p>
 
        <div className="bg-black/40 p-4 rounded-lg text-center mb-6">
          <p className="text-gray-400 text-sm">Token Number</p>
          <h2 className="text-2xl font-bold text-orange-500">
            #{order.token}
          </h2>
        </div>
 
        <p className="text-sm text-gray-400 mb-4">
          Payment Method: <span className="text-white">{order.payment}</span>
        </p>

        {/* ITEMS */}
        <div className="border-t border-white/10 pt-4 space-y-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span>
                {item.name} × {item.qty}
              </span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
        </div>

        {/* TOTAL */}
        <div className="border-t border-white/10 mt-4 pt-4 flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-green-400">₹{order.total}</span>
        </div>

        {/* FOOTER */}
        <p className="text-center text-gray-400 text-sm mt-6">
          We appreciate your visit ❤️ <br />
          Please come again!
        </p>

        {/* BUTTON */}
        <button
          onClick={() => navigate("/")}
          className="w-full mt-6 bg-orange-500 py-3 rounded-lg hover:bg-orange-600 transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Receipt;