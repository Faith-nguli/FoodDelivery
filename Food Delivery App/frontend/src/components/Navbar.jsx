import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const { cart } = useContext(CartContext);

  // ✅ Logout clears localStorage + context
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🍔 Food Delivery</h2>

      <div>
        <Link style={styles.link} to="/restaurants">
          Restaurants
        </Link>
        <Link style={styles.link} to="/restaurant-list">
          Browse
        </Link>
        <Link style={styles.link} to="/addrestaurant">
          Add Restaurant
        </Link>
        <Link style={styles.link} to="/orders">
          Orders
        </Link>
        <Link style={styles.link} to="/profile">
          Profile
        </Link>
        <Link style={styles.link} to="/orders">
  🛒 Cart ({cart.length})
</Link>

        {user ? (
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <Link style={styles.link} to="/login">
              Login
            </Link>
            <Link style={styles.link} to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

// ✅ Inline styles for clean layout
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "#ff6347",
    color: "white",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  link: {
    margin: "0 10px",
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  },
  logoutBtn: {
    marginLeft: "10px",
    background: "white",
    color: "#ff6347",
    border: "none",
    borderRadius: "5px",
    padding: "5px 10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
