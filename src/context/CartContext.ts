import { createContext } from "react";
import type { Product } from "../data/products";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export type CartState = {
  cart: CartItem[];
};

export type Action =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "INCREASE_QTY"; payload: number }
  | { type: "DECREASE_QTY"; payload: number };

export type CartContextType = {
  state: CartState;
  dispatch: React.Dispatch<Action>;
};

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);