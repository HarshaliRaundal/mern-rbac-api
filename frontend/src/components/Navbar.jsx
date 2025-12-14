"use client"

import { useNavigate } from "react-router-dom"

function Navbar({ user, onLogout }) {
  const navigate = useNavigate()

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <h2 style={styles.logo} onClick={() => navigate("/dashboard")}>
          MERN Auth
        </h2>
        {user && (
          <div style={styles.userSection}>
            <span style={styles.userName}>
              {user.name} ({user.role})
            </span>
            <button style={styles.logoutBtn} onClick={onLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    backgroundColor: "#1e293b",
    padding: "1rem 0",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 1rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: "#fff",
    margin: 0,
    cursor: "pointer",
  },
  userSection: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  userName: {
    color: "#94a3b8",
  },
  logoutBtn: {
    padding: "0.5rem 1rem",
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
}

export default Navbar
