import { products } from "../data/products";
import { useCart } from "../context/useCart";

export default function ProductList() {
  const { dispatch } = useCart();

  return (
    <div style={{ flex: 2 }}>
      <h2>Products</h2>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            background: "white",
            padding: "20px",
            marginBottom: "15px",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h4>{product.name}</h4>
            <p>₹{product.price}</p>
          </div>

          <button
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "8px 14px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            onClick={() =>
              dispatch({ type: "ADD_ITEM", payload: product })
            }
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}