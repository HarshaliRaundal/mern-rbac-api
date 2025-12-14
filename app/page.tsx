export default function Page() {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>MERN Stack Authentication & Task Management</h1>
        <p style={styles.subtitle}>
          Production-ready full-stack application with JWT, RBAC, and comprehensive documentation
        </p>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Project Structure</h2>
          <p style={styles.text}>
            This project contains a complete MERN stack application with separate backend and frontend:
          </p>
          <ul style={styles.list}>
            <li>
              <strong>backend/</strong> - Node.js + Express + MongoDB REST API
            </li>
            <li>
              <strong>frontend/</strong> - React + Vite application
            </li>
            <li>
              <strong>POSTMAN_COLLECTION.json</strong> - Complete API testing collection
            </li>
            <li>
              <strong>SCALABILITY.md</strong> - Architecture and scaling guide
            </li>
            <li>
              <strong>README.md</strong> - Complete setup instructions
            </li>
          </ul>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Quick Start</h2>
          <div style={styles.step}>
            <h3 style={styles.stepTitle}>1. Download the Project</h3>
            <p style={styles.text}>Click the three dots (⋮) in the top right and select "Download ZIP"</p>
          </div>
          <div style={styles.step}>
            <h3 style={styles.stepTitle}>2. Setup Backend</h3>
            <pre style={styles.code}>
              {`cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev`}
            </pre>
          </div>
          <div style={styles.step}>
            <h3 style={styles.stepTitle}>3. Setup Frontend</h3>
            <pre style={styles.code}>
              {`cd frontend
npm install
npm run dev`}
            </pre>
          </div>
          <div style={styles.step}>
            <h3 style={styles.stepTitle}>4. Test with Postman</h3>
            <p style={styles.text}>
              Import <code>POSTMAN_COLLECTION.json</code> into Postman to test all API endpoints
            </p>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Features</h2>
          <div style={styles.features}>
            <div style={styles.feature}>
              <h3 style={styles.featureTitle}>🔐 Authentication</h3>
              <p style={styles.featureText}>JWT-based auth with secure password hashing</p>
            </div>
            <div style={styles.feature}>
              <h3 style={styles.featureTitle}>👥 RBAC</h3>
              <p style={styles.featureText}>Role-Based Access Control (User & Admin)</p>
            </div>
            <div style={styles.feature}>
              <h3 style={styles.featureTitle}>📋 Task Management</h3>
              <p style={styles.featureText}>Complete CRUD operations with ownership</p>
            </div>
            <div style={styles.feature}>
              <h3 style={styles.featureTitle}>🔒 Security</h3>
              <p style={styles.featureText}>Helmet, CORS, validation, error handling</p>
            </div>
            <div style={styles.feature}>
              <h3 style={styles.featureTitle}>📚 Documentation</h3>
              <p style={styles.featureText}>Complete API docs and Postman collection</p>
            </div>
            <div style={styles.feature}>
              <h3 style={styles.featureTitle}>📈 Scalable</h3>
              <p style={styles.featureText}>Production-ready architecture patterns</p>
            </div>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>API Endpoints</h2>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Method</th>
                <th style={styles.th}>Endpoint</th>
                <th style={styles.th}>Access</th>
                <th style={styles.th}>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr style={styles.tr}>
                <td style={styles.td}>
                  <span style={styles.methodPost}>POST</span>
                </td>
                <td style={styles.td}>/api/v1/auth/register</td>
                <td style={styles.td}>Public</td>
                <td style={styles.td}>Register new user</td>
              </tr>
              <tr style={styles.tr}>
                <td style={styles.td}>
                  <span style={styles.methodPost}>POST</span>
                </td>
                <td style={styles.td}>/api/v1/auth/login</td>
                <td style={styles.td}>Public</td>
                <td style={styles.td}>Login user</td>
              </tr>
              <tr style={styles.tr}>
                <td style={styles.td}>
                  <span style={styles.methodGet}>GET</span>
                </td>
                <td style={styles.td}>/api/v1/auth/me</td>
                <td style={styles.td}>Private</td>
                <td style={styles.td}>Get current user</td>
              </tr>
              <tr style={styles.tr}>
                <td style={styles.td}>
                  <span style={styles.methodPost}>POST</span>
                </td>
                <td style={styles.td}>/api/v1/tasks</td>
                <td style={styles.td}>Private</td>
                <td style={styles.td}>Create task</td>
              </tr>
              <tr style={styles.tr}>
                <td style={styles.td}>
                  <span style={styles.methodGet}>GET</span>
                </td>
                <td style={styles.td}>/api/v1/tasks</td>
                <td style={styles.td}>Private</td>
                <td style={styles.td}>Get all tasks</td>
              </tr>
              <tr style={styles.tr}>
                <td style={styles.td}>
                  <span style={styles.methodPut}>PUT</span>
                </td>
                <td style={styles.td}>/api/v1/tasks/:id</td>
                <td style={styles.td}>Private</td>
                <td style={styles.td}>Update task</td>
              </tr>
              <tr style={styles.tr}>
                <td style={styles.td}>
                  <span style={styles.methodDelete}>DELETE</span>
                </td>
                <td style={styles.td}>/api/v1/tasks/:id</td>
                <td style={styles.td}>Private</td>
                <td style={styles.td}>Delete task</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Tech Stack</h2>
          <div style={styles.techStack}>
            <div>
              <h3 style={styles.techTitle}>Backend</h3>
              <ul style={styles.techList}>
                <li>Node.js + Express.js</li>
                <li>MongoDB + Mongoose</li>
                <li>JWT + bcryptjs</li>
                <li>express-validator</li>
                <li>helmet + cors + morgan</li>
              </ul>
            </div>
            <div>
              <h3 style={styles.techTitle}>Frontend</h3>
              <ul style={styles.techList}>
                <li>React 18</li>
                <li>React Router v6</li>
                <li>Axios</li>
                <li>Vite</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={styles.alert}>
          <strong>Note:</strong> This is a standalone MERN project. Download the ZIP file and follow the README.md for
          complete setup instructions.
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#0f172a",
    color: "#e2e8f0",
    padding: "2rem 1rem",
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "0.5rem",
    color: "#f1f5f9",
    textAlign: "center" as const,
  },
  subtitle: {
    fontSize: "1.125rem",
    color: "#94a3b8",
    textAlign: "center" as const,
    marginBottom: "3rem",
  },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: "8px",
    padding: "2rem",
    marginBottom: "2rem",
    border: "1px solid #334155",
  },
  cardTitle: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "1rem",
    color: "#f1f5f9",
  },
  text: {
    lineHeight: "1.75",
    color: "#cbd5e1",
    marginBottom: "1rem",
  },
  list: {
    marginLeft: "1.5rem",
    lineHeight: "2",
    color: "#cbd5e1",
  },
  step: {
    marginBottom: "1.5rem",
  },
  stepTitle: {
    fontSize: "1.125rem",
    fontWeight: "600",
    marginBottom: "0.5rem",
    color: "#f1f5f9",
  },
  code: {
    backgroundColor: "#0f172a",
    padding: "1rem",
    borderRadius: "4px",
    overflow: "auto",
    fontSize: "0.875rem",
    color: "#94a3b8",
    border: "1px solid #334155",
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
  },
  feature: {
    padding: "1rem",
    backgroundColor: "#0f172a",
    borderRadius: "8px",
    border: "1px solid #334155",
  },
  featureTitle: {
    fontSize: "1.125rem",
    fontWeight: "600",
    marginBottom: "0.5rem",
    color: "#f1f5f9",
  },
  featureText: {
    color: "#94a3b8",
    fontSize: "0.875rem",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    fontSize: "0.875rem",
  },
  th: {
    padding: "0.75rem",
    textAlign: "left" as const,
    borderBottom: "2px solid #334155",
    fontWeight: "600",
    color: "#f1f5f9",
  },
  tr: {
    borderBottom: "1px solid #334155",
  },
  td: {
    padding: "0.75rem",
    color: "#cbd5e1",
  },
  methodGet: {
    backgroundColor: "#10b981",
    color: "#fff",
    padding: "0.25rem 0.5rem",
    borderRadius: "4px",
    fontSize: "0.75rem",
    fontWeight: "600",
  },
  methodPost: {
    backgroundColor: "#3b82f6",
    color: "#fff",
    padding: "0.25rem 0.5rem",
    borderRadius: "4px",
    fontSize: "0.75rem",
    fontWeight: "600",
  },
  methodPut: {
    backgroundColor: "#f59e0b",
    color: "#fff",
    padding: "0.25rem 0.5rem",
    borderRadius: "4px",
    fontSize: "0.75rem",
    fontWeight: "600",
  },
  methodDelete: {
    backgroundColor: "#ef4444",
    color: "#fff",
    padding: "0.25rem 0.5rem",
    borderRadius: "4px",
    fontSize: "0.75rem",
    fontWeight: "600",
  },
  techStack: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
  },
  techTitle: {
    fontSize: "1.125rem",
    fontWeight: "600",
    marginBottom: "1rem",
    color: "#f1f5f9",
  },
  techList: {
    marginLeft: "1.5rem",
    lineHeight: "2",
    color: "#94a3b8",
  },
  alert: {
    backgroundColor: "#1e40af",
    padding: "1rem",
    borderRadius: "8px",
    border: "1px solid #3b82f6",
    color: "#dbeafe",
    textAlign: "center" as const,
  },
}
