import express from "express"
import { body } from "express-validator"
import { createTask, getTasks, getTask, updateTask, deleteTask } from "../controllers/taskController.js"
import { authenticateUser } from "../middlewares/auth.js"
import validate from "../middlewares/validate.js"

const router = express.Router()

// Validation rules
const taskValidation = [
  body("title").trim().notEmpty().withMessage("Task title is required"),
  body("description").trim().notEmpty().withMessage("Task description is required"),
  body("status").optional().isIn(["pending", "in-progress", "completed"]).withMessage("Invalid status value"),
]

// All routes require authentication
router.use(authenticateUser)

router.route("/").post(taskValidation, validate, createTask).get(getTasks)

router.route("/:id").get(getTask).put(updateTask).delete(deleteTask)

export default router
