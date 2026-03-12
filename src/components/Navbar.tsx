import { useCart } from "../context/useCart";

export default function Navbar() {
  const { state } = useCart();

  const totalItems = state.cart.reduce(
    (acc: number, item) => acc + item.quantity,
    0
  );

  return (
    <div
      style={{
        background: "#1e293b",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>🛒 MyShop</h2>
      <h3>Cart Items: {totalItems}</h3>
    </div>
  );
}