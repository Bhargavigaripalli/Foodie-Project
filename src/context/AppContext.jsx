 import { createContext, useReducer, useEffect } from "react";
import cartReducer from "../reducer/cartReducer";

export const AppContext = createContext({
  state: { cart: [] },
  dispatch: () => null,
});

const initialState = {
  cart: JSON.parse(localStorage.getItem("cart")) || [],
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};