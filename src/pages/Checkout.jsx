import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const [method, setMethod] = useState("");
  const { state } = useContext(AppContext);
  const navigate = useNavigate();

  const handlePayment = () => {
    if (!method) {
      alert("Select payment method");
      return;
    }

    const order = {
      items: state.cart,
      total: state.cart.reduce((sum, i) => sum + i.price * i.qty, 0),
      payment: method,
      token: Math.floor(100000 + Math.random() * 900000),
    };

    navigate("/receipt", { state: order });
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white flex flex-col items-center justify-center">

      <h1 className="text-3xl font-bold mb-6">Select Payment 💳</h1>

      <div className="space-y-4 w-64">

        {["Card", "UPI", "Cash"].map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            className={`w-full p-3 rounded border ${
              method === m
                ? "bg-orange-500"
                : "bg-[#0f172a]"
            }`}
          >
            {m}
          </button>
        ))}

        <button
          onClick={handlePayment}
          className="w-full mt-4 bg-green-500 py-3 rounded"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default Checkout;