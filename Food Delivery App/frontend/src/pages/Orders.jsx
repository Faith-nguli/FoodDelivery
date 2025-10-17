// src/pages/Orders.jsx
import { useContext } from "react";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";

export default function Orders() {
  const { cart, removeFromCart, getTotal, clearCart } = useContext(CartContext);

  const handlePlaceOrder = () => {
    alert("Order placed successfully!");
    clearCart();
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: "2rem" }}>
        <h2 className="text-2xl font-semibold mb-4">Your Orders</h2>

        {cart.length === 0 ? (
          <p>No items in your cart.</p>
        ) : (
          <>
            {cart.map((item, i) => (
              <div
                key={i}
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "5px",
                }}
              >
                <p>
                  {item.name} - {item.quantity || 1} × Ksh {item.price}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "4px",
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
            <h3>Total: Ksh {getTotal()}</h3>
            <button
              onClick={handlePlaceOrder}
              style={{
                background: "#ff6347",
                color: "white",
                padding: "8px 16px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Place Order
            </button>
          </>
        )}
      </div>
    </>
  );
}
