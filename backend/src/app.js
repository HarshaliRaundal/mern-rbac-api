import express from "express"
import helmet from "helmet"
import cors from "cors"
import morgan from "morgan"
import errorHandler from "./middlewares/errorHandler.js"
import authRoutes from "./routes/authRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"

const app = express()

// Security middleware
app.use(helmet())

// CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
)

// Body parser
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Logging middleware
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"))
}

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
  })
})

// API Routes
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/tasks", taskRoutes)

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  })
})

// Error handler middleware (must be last)
app.use(errorHandler)

export default app
