import { CartProvider, useCart, useCartDispatch } from "./CartContext";
import "./App.css";

const PRODUCTS = [
  { id: 1, name: "Keyboard", price: 1200 },
  { id: 2, name: "Mouse", price: 600 },
  { id: 3, name: "Headphones", price: 1800 },
  { id: 4, name: "USB Hub", price: 750 },
];

function ProductList() {
  const dispatch = useCartDispatch();
  return (
    <section>
      <h2>Products</h2>
      {PRODUCTS.map((p) => (
        <div className="row" key={p.id}>
          <span>{p.name} — ₹{p.price}</span>
          <button onClick={() => dispatch({ type: "ADD", item: p })}>Add</button>
        </div>
      ))}
    </section>
  );
}

function Cart() {
  const { items, count, total } = useCart();
  const dispatch = useCartDispatch();

  return (
    <section>
      <h2>Cart ({count})</h2>
      {items.length === 0 && <p>Cart is empty</p>}
      {items.map((i) => (
        <div className="row" key={i.id}>
          <span>{i.name} — ₹{i.price}</span>
          <span>
            <button onClick={() => dispatch({ type: "CHANGE_QTY", id: i.id, qty: i.qty - 1 })}>−</button>
            <b className="qty">{i.qty}</b>
            <button onClick={() => dispatch({ type: "CHANGE_QTY", id: i.id, qty: i.qty + 1 })}>+</button>
            <button onClick={() => dispatch({ type: "REMOVE", id: i.id })}>Remove</button>
          </span>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
      {items.length > 0 && (
        <button onClick={() => dispatch({ type: "CLEAR" })}>Clear Cart</button>
      )}
    </section>
  );
}

export default function App() {
  return (
    <CartProvider>
      <div className="app">
        <h1>Shopping Cart</h1>
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
  );
}
