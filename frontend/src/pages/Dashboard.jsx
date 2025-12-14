"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import TaskCard from "../components/TaskCard"
import { getMe } from "../api/auth"
import { getTasks, createTask, updateTask, deleteTask } from "../api/tasks"

function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
  })
  const [message, setMessage] = useState({ type: "", text: "" })

  useEffect(() => {
    fetchUserAndTasks()
  }, [])

  const fetchUserAndTasks = async () => {
    try {
      const [userRes, tasksRes] = await Promise.all([getMe(), getTasks()])
      setUser(userRes.data.data)
      setTasks(tasksRes.data.data)
    } catch (error) {
      console.error("Error fetching data:", error)
      if (error.response?.status === 401) {
        localStorage.removeItem("token")
        navigate("/login")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage({ type: "", text: "" })

    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData)
        setMessage({ type: "success", text: "Task updated successfully!" })
      } else {
        await createTask(formData)
        setMessage({ type: "success", text: "Task created successfully!" })
      }
      setFormData({ title: "", description: "", status: "pending" })
      setShowForm(false)
      setEditingTask(null)
      fetchUserAndTasks()
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Operation failed"
      setMessage({ type: "error", text: errorMsg })
    }
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setFormData({
      title: task.title,
      description: task.description,
      status: task.status,
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return

    try {
      await deleteTask(id)
      setMessage({ type: "success", text: "Task deleted successfully!" })
      fetchUserAndTasks()
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Delete failed"
      setMessage({ type: "error", text: errorMsg })
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingTask(null)
    setFormData({ title: "", description: "", status: "pending" })
  }

  if (loading) {
    return <div style={styles.loading}>Loading...</div>
  }

  return (
    <div style={styles.container}>
      <Navbar user={user} onLogout={handleLogout} />
      <div style={styles.content}>
        <div style={styles.header}>
          <h1 style={styles.pageTitle}>Task Dashboard</h1>
          <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "+ New Task"}
          </button>
        </div>

        {message.text && (
          <div style={{ ...styles.message, ...(message.type === "error" ? styles.error : styles.success) }}>
            {message.text}
          </div>
        )}

        {showForm && (
          <div style={styles.formContainer}>
            <h3 style={styles.formTitle}>{editingTask ? "Edit Task" : "Create New Task"}</h3>
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  style={styles.textarea}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Status</label>
                <select name="status" value={formData.status} onChange={handleChange} style={styles.input}>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div style={styles.formActions}>
                <button type="submit" style={styles.submitButton}>
                  {editingTask ? "Update Task" : "Create Task"}
                </button>
                <button type="button" onClick={handleCancel} style={styles.cancelButton}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div style={styles.tasksGrid}>
          {tasks.length === 0 ? (
            <p style={styles.noTasks}>No tasks yet. Create your first task!</p>
          ) : (
            tasks.map((task) => <TaskCard key={task._id} task={task} onEdit={handleEdit} onDelete={handleDelete} />)
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f1f5f9",
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem 1rem",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "2rem",
  },
  pageTitle: {
    color: "#1e293b",
    margin: 0,
  },
  addButton: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "500",
  },
  loading: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    fontSize: "1.25rem",
    color: "#64748b",
  },
  message: {
    padding: "1rem",
    borderRadius: "4px",
    marginBottom: "1.5rem",
  },
  success: {
    backgroundColor: "#d1fae5",
    color: "#065f46",
  },
  error: {
    backgroundColor: "#fee2e2",
    color: "#991b1b",
  },
  formContainer: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "8px",
    marginBottom: "2rem",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  formTitle: {
    marginTop: 0,
    marginBottom: "1.5rem",
    color: "#1e293b",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "0.5rem",
    color: "#475569",
    fontWeight: "500",
  },
  input: {
    padding: "0.75rem",
    border: "1px solid #cbd5e1",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  textarea: {
    padding: "0.75rem",
    border: "1px solid #cbd5e1",
    borderRadius: "4px",
    fontSize: "1rem",
    fontFamily: "inherit",
    resize: "vertical",
  },
  formActions: {
    display: "flex",
    gap: "1rem",
    marginTop: "0.5rem",
  },
  submitButton: {
    flex: 1,
    padding: "0.75rem",
    backgroundColor: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  cancelButton: {
    flex: 1,
    padding: "0.75rem",
    backgroundColor: "#6b7280",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  tasksGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "1.5rem",
  },
  noTasks: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "1.1rem",
    padding: "2rem",
  },
}

export default Dashboard
