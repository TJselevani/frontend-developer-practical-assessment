import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import LogoutModal from "../auth/logoutModal";

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <header style={styles.header}>
      <h2 style={styles.title}>Inua Mkulima Subsidy Program</h2>
      <div style={styles.userSection}>
        <span style={styles.loggedInAs}>Logged In As:</span>
        <span style={styles.userName}>{user?.toUpperCase()}</span>
        <button
          onClick={() => setShowLogoutModal(true)}
          style={styles.logoutButton}
        >
          <span style={styles.logoutIcon}>⮢</span> Logout
        </button>
        <LogoutModal
          isOpen={showLogoutModal}
          onClose={() => setShowLogoutModal(false)}
          onConfirm={logout}
        />
      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: "#3d3d29", // Dark olive/brownish as seen in image
    color: "white",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "60px",
    boxSizing: "border-box" as const,
  },
  title: {
    margin: 0,
    fontSize: "1.2rem",
    fontWeight: 600,
  },
  userSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  loggedInAs: {
    fontSize: "0.85rem",
    opacity: 0.8,
  },
  userName: {
    fontSize: "0.9rem",
    fontWeight: "bold" as const,
    marginRight: "10px",
  },
  logoutButton: {
    backgroundColor: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "white",
    padding: "5px 12px",
    borderRadius: "4px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "0.9rem",
  },
  logoutIcon: {
    fontSize: "1.1rem",
  },
};

export default Header;
