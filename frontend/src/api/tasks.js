import API from "./axios"

export const getTasks = () => API.get("/tasks")

export const getTask = (id) => API.get(`/tasks/${id}`)

export const createTask = (taskData) => API.post("/tasks", taskData)

export const updateTask = (id, taskData) => API.put(`/tasks/${id}`, taskData)

export const deleteTask = (id) => API.delete(`/tasks/${id}`)
