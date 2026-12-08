import { createContext, useContext, useReducer, useEffect, useMemo } from "react";

const STORAGE_KEY = "shopping-cart";

// Two contexts: components that only dispatch don't re-render on state change
const CartStateContext = createContext(null);
const CartDispatchContext = createContext(null);

// ---------- Reducer ----------
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.some((i) => i.id === action.item.id);
      return exists
        ? state.map((i) => (i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state, { ...action.item, qty: 1 }];
    }
    case "REMOVE":
      return state.filter((i) => i.id !== action.id);
    case "CHANGE_QTY":
      return action.qty < 1
        ? state.filter((i) => i.id !== action.id)
        : state.map((i) => (i.id === action.id ? { ...i, qty: action.qty } : i));
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

// Lazy initializer: load saved cart from localStorage
const init = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
};

// ---------- Provider ----------
export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], init);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const state = useMemo(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((s, i) => s + i.price * i.qty, 0),
    }),
    [items]
  );

  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

// ---------- Hooks ----------
export const useCart = () => useContext(CartStateContext);
export const useCartDispatch = () => useContext(CartDispatchContext);
