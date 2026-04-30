 const cartReducer = (state, action) => {
  switch (action.type) {

    case "ADD_TO_CART": {
      const cart = state.cart || [];
      const payload = action.payload;

      const existing = cart.find((item) => item.id === payload.id);

      if (existing) {
        return {
          ...state,
          cart: cart.map((item) =>
            item.id === payload.id
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [...cart, { ...payload, qty: 1 }],
      };
    }

    case "INCREASE_QTY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, qty: item.qty + 1 }
            : item
        ),
      };

    case "DECREASE_QTY":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.payload
              ? { ...item, qty: item.qty - 1 }
              : item
          )
          .filter((item) => item.qty > 0),
      };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.id !== action.payload
        ),
      };
      case "CLEAR_CART":
  return {
    ...state,
    cart: [],
  };
    default:
      return state;
  }
};

export default cartReducer;