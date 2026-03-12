import { useCart } from "../context/useCart";

export default function Cart() {
  const { state, dispatch } = useCart();

  const total = state.cart.reduce(
    (acc: number, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div
      style={{
        flex: 1,
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
      }}
    >
      <h2>Your Cart</h2>

      {state.cart.map((item) => (
        <div
          key={item.id}
          style={{
            marginBottom: "15px",
            borderBottom: "1px solid #ddd",
            paddingBottom: "10px",
          }}
        >
          <h4>{item.name}</h4>
          <p>Price: ₹{item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <button
            style={{
              marginRight: "5px",
              padding: "5px 10px",
              borderRadius: "5px",
              border: "none",
              background: "#e2e8f0",
              cursor: "pointer",
            }}
            onClick={() =>
              dispatch({ type: "INCREASE_QTY", payload: item.id })
            }
          >
            +
          </button>

          <button
            style={{
              marginRight: "5px",
              padding: "5px 10px",
              borderRadius: "5px",
              border: "none",
              background: "#e2e8f0",
              cursor: "pointer",
            }}
            onClick={() =>
              dispatch({ type: "DECREASE_QTY", payload: item.id })
            }
          >
            -
          </button>

          <button
            style={{
              padding: "5px 10px",
              borderRadius: "5px",
              border: "none",
              background: "#ef4444",
              color: "white",
              cursor: "pointer",
            }}
            onClick={() =>
              dispatch({ type: "REMOVE_ITEM", payload: item.id })
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h3 style={{ marginTop: "20px" }}>Total: ₹{total}</h3>
    </div>
  );
}