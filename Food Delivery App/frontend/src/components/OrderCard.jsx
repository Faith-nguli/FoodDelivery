export default function OrderCard({ order }) {
  return (
    <div style={styles.card}>
      <p><b>Restaurant:</b> {order.restaurantName}</p>
      <p><b>Items:</b> {order.items.join(", ")}</p>
      <p><b>Status:</b> {order.status}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "1rem",
    margin: "1rem",
  },
};
