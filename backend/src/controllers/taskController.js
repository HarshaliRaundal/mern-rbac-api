import Task from "../models/Task.js"
import ApiError from "../utils/ApiError.js"

// @desc    Create new task
// @route   POST /api/v1/tasks
// @access  Private
export const createTask = async (req, res, next) => {
  try {
    req.body.user = req.user.id

    const task = await Task.create(req.body)

    res.status(201).json({
      success: true,
      data: task,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Private
export const getTasks = async (req, res, next) => {
  try {
    let query

    // Admin can see all tasks, users only their own
    if (req.user.role === "admin") {
      query = Task.find().populate("user", "name email")
    } else {
      query = Task.find({ user: req.user.id })
    }

    const tasks = await query.sort("-createdAt")

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single task
// @route   GET /api/v1/tasks/:id
// @access  Private
export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate("user", "name email")

    if (!task) {
      return next(new ApiError("Task not found", 404))
    }

    // Check ownership or admin
    if (task.user._id.toString() !== req.user.id && req.user.role !== "admin") {
      return next(new ApiError("Not authorized to access this task", 403))
    }

    res.status(200).json({
      success: true,
      data: task,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private
export const updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id)

    if (!task) {
      return next(new ApiError("Task not found", 404))
    }

    // Check ownership or admin
    if (task.user.toString() !== req.user.id && req.user.role !== "admin") {
      return next(new ApiError("Not authorized to update this task", 403))
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    res.status(200).json({
      success: true,
      data: task,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)

    if (!task) {
      return next(new ApiError("Task not found", 404))
    }

    // Check ownership or admin
    if (task.user.toString() !== req.user.id && req.user.role !== "admin") {
      return next(new ApiError("Not authorized to delete this task", 403))
    }

    await task.deleteOne()

    res.status(200).json({
      success: true,
      data: {},
    })
  } catch (error) {
    next(error)
  }
}
