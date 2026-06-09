import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LogoutModal from "./auth/logoutModal";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>MyApp</h2>
      <ul style={styles.navLinks}>
        <li style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link to="/" style={styles.link}>
            Home
          </Link>

          <Link to="/products" style={styles.link}>
            Products
          </Link>
        </li>
        {isAuthenticated ? (
          <>
            <li style={styles.userInfo}>Hi, {user}</li>
            <li>
              {/* <button onClick={logout} >
                Logout
              </button> */}

              <button
                style={styles.logoutButton}
                onClick={() => setShowLogoutModal(true)}
                className="rounded bg-red-500 px-4 py-2 text-white"
              >
                Logout
              </button>

              <LogoutModal
                isOpen={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                onConfirm={logout}
              />
            </li>
          </>
        ) : (
          <li>
            <Link to="/signin" style={styles.link}>
              Sign In
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem",
    backgroundColor: "#282c34",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "1rem",
    margin: 0,
    padding: 0,
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
  },
  userInfo: {
    fontSize: "0.9rem",
    color: "#ccc",
  },
  logoutButton: {
    backgroundColor: "transparent",
    border: "1px solid white",
    color: "white",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
