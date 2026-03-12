import { useReducer } from "react";
import type { ReactNode } from "react";
import { CartContext } from "./CartContext";
import type { CartState, Action } from "./CartContext";

const reducer = (state: CartState, action: Action): CartState => {
  switch (action.type) {
    case "ADD_ITEM": {
      const item = state.cart.find((p) => p.id === action.payload.id);

      if (item) {
        return {
          cart: state.cart.map((p) =>
            p.id === action.payload.id
              ? { ...p, quantity: p.quantity + 1 }
              : p
          ),
        };
      }

      return {
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }

    case "REMOVE_ITEM":
      return {
        cart: state.cart.filter((p) => p.id !== action.payload),
      };

    case "INCREASE_QTY":
      return {
        cart: state.cart.map((p) =>
          p.id === action.payload ? { ...p, quantity: p.quantity + 1 } : p
        ),
      };

    case "DECREASE_QTY":
      return {
        cart: state.cart
          .map((p) =>
            p.id === action.payload ? { ...p, quantity: p.quantity - 1 } : p
          )
          .filter((p) => p.quantity > 0),
      };

    default:
      return state;
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { cart: [] });

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}