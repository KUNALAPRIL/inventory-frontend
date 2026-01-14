import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>Inventory</h2>

      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>📊 Dashboard</Link>
        <Link to="/table" style={styles.link}>📋 Table View</Link>
        <Link to="/minimal" style={styles.link}>📦 Minimal UI</Link>
        <Link to="/admin" style={styles.link}>🛠 Admin Panel</Link>
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#1e1e2f",
    padding: "20px",
    color: "white",
    position: "fixed",
    top: 0,
    left: 0,
  },
  logo: {
    margin: "0 0 20px 0",
    fontSize: "22px",
    fontWeight: "bold",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  link: {
    textDecoration: "none",
    color: "#ddd",
    padding: "10px",
    borderRadius: "6px",
    background: "#2b2b40",
  },
};
