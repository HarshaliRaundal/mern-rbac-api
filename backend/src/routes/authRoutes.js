import express from "express"
import { body } from "express-validator"
import { register, login, getMe } from "../controllers/authController.js"
import { authenticateUser } from "../middlewares/auth.js"
import validate from "../middlewares/validate.js"

const router = express.Router()

// Validation rules
const registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
]

const loginValidation = [
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
]

router.post("/register", registerValidation, validate, register)
router.post("/login", loginValidation, validate, login)
router.get("/me", authenticateUser, getMe)

export default router
