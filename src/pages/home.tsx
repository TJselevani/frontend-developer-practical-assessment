import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Dashboard</h1>
        <p style={styles.welcome}>Welcome back, {user}!</p>
      </header>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Wallet Balance</h3>
          <p style={styles.statValue}>Kes 2,400.00</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Active Subsidies</h3>
          <p style={styles.statValue}>12</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Pending Transactions</h3>
          <p style={styles.statValue}>3</p>
        </div>
      </div>

      <div style={styles.actions}>
        <button 
          onClick={() => navigate('/products')} 
          style={styles.primaryButton}
        >
          View Products List
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "30px",
  },
  header: {
    marginBottom: "10px",
  },
  title: {
    fontSize: "1.8rem",
    margin: "0 0 5px 0",
    color: "#333",
  },
  welcome: {
    fontSize: "1rem",
    color: "#666",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },
  statCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    border: "1px solid #eee",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  statTitle: {
    fontSize: "0.9rem",
    color: "#888",
    margin: "0 0 10px 0",
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
  },
  statValue: {
    fontSize: "1.5rem",
    fontWeight: "bold" as const,
    color: "#3d3d29",
    margin: 0,
  },
  actions: {
    marginTop: "20px",
  },
  primaryButton: {
    backgroundColor: "#f0ad4e",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "4px",
    fontSize: "1rem",
    fontWeight: "bold" as const,
    cursor: "pointer",
  }
};
