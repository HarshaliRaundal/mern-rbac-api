import User from "../models/User.js"
import { verifyToken } from "../utils/jwt.js"
import ApiError from "../utils/ApiError.js"

// Protect routes - Authenticate user
export const authenticateUser = async (req, res, next) => {
  try {
    let token

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1]
    }

    if (!token) {
      return next(new ApiError("Not authorized to access this route", 401))
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      return next(new ApiError("Not authorized, token failed", 401))
    }

    req.user = await User.findById(decoded.id).select("-password")

    if (!req.user) {
      return next(new ApiError("User not found", 404))
    }

    next()
  } catch (error) {
    next(new ApiError("Not authorized to access this route", 401))
  }
}

// Authorize roles
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new ApiError(`User role '${req.user.role}' is not authorized to access this route`, 403))
    }
    next()
  }
}
