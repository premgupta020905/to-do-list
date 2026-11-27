
const express = require("express");
const router = express.Router();

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskStatus,
  searchTasks,
} = require("../controllers/taskController");

// Create Task
router.post("/", createTask);

// Get All Tasks
router.get("/", getAllTasks);

// Search Tasks
router.get("/search", searchTasks);

// Get Single Task
router.get("/:id", getTaskById);

// Update Task
router.put("/:id", updateTask);

// Delete Task
router.delete("/:id", deleteTask);

// Update Task Status
router.patch("/:id/status", updateTaskStatus);

module.exports = router;
