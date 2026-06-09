import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar: React.FC = () => {
  return (
    <aside style={styles.sidebar}>
      <nav style={styles.nav}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            ...styles.link,
            ...(isActive ? styles.activeLink : {}),
          })}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/products"
          style={({ isActive }) => ({
            ...styles.link,
            ...(isActive ? styles.activeLink : {}),
          })}
        >
          Products
        </NavLink>

        <NavLink
          to="/transactions"
          style={({ isActive }) => ({
            ...styles.link,
            ...(isActive ? styles.activeLink : {}),
          })}
        >
          Transactions
        </NavLink>

        <NavLink
          to="/reports"
          style={({ isActive }) => ({
            ...styles.link,
            ...(isActive ? styles.activeLink : {}),
          })}
        >
          Reports
        </NavLink>
      </nav>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: "240px",
    backgroundColor: "white",
    borderRight: "1px solid #eee",
    height: "calc(100vh - 60px)",
    padding: "20px 0",
    boxSizing: "border-box" as const,
  },
  nav: {
    display: "flex",
    flexDirection: "column" as const,
  },
  link: {
    padding: "15px 25px",
    textDecoration: "none",
    color: "#666",
    fontSize: "1rem",
    fontWeight: 500,
    borderLeft: "4px solid transparent",
    transition: "all 0.2s",
  },
  activeLink: {
    color: "#222",
    backgroundColor: "#f9f9f9",
    borderLeft: "4px solid #f0ad4e", // Yellow border as seen in image
  },
};

export default Sidebar;
