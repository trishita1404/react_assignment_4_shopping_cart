import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartProvider";

export default function App() {
  return (
    <CartProvider>
      <Navbar />

      <div
        style={{
          display: "flex",
          gap: "40px",
          padding: "30px",
          background: "#f4f6f8",
          minHeight: "100vh",
        }}
      >
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
  );
}