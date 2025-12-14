"use client"

function TaskCard({ task, onEdit, onDelete }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "#10b981"
      case "in-progress":
        return "#f59e0b"
      default:
        return "#6b7280"
    }
  }

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.title}>{task.title}</h3>
        <span style={{ ...styles.badge, backgroundColor: getStatusColor(task.status) }}>{task.status}</span>
      </div>
      <p style={styles.description}>{task.description}</p>
      {task.user && typeof task.user === "object" && <p style={styles.owner}>Owner: {task.user.name}</p>}
      <div style={styles.actions}>
        <button style={styles.editBtn} onClick={() => onEdit(task)}>
          Edit
        </button>
        <button style={styles.deleteBtn} onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
      <small style={styles.date}>Created: {new Date(task.createdAt).toLocaleDateString()}</small>
    </div>
  )
}

const styles = {
  card: {
    backgroundColor: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "1.5rem",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "0.75rem",
  },
  title: {
    margin: 0,
    fontSize: "1.25rem",
    color: "#1e293b",
  },
  badge: {
    padding: "0.25rem 0.75rem",
    borderRadius: "12px",
    fontSize: "0.75rem",
    color: "#fff",
    fontWeight: "500",
  },
  description: {
    color: "#64748b",
    marginBottom: "1rem",
    lineHeight: "1.5",
  },
  owner: {
    fontSize: "0.875rem",
    color: "#6b7280",
    marginBottom: "1rem",
  },
  actions: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "0.5rem",
  },
  editBtn: {
    padding: "0.5rem 1rem",
    backgroundColor: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.875rem",
  },
  deleteBtn: {
    padding: "0.5rem 1rem",
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.875rem",
  },
  date: {
    color: "#9ca3af",
    fontSize: "0.75rem",
  },
}

export default TaskCard
