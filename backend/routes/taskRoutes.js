import express from "express";

import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// GET TASKS
router.get(
  "/",
  authMiddleware,
  getTasks
);

// ADD TASK
router.post(
  "/",
  authMiddleware,
  addTask
);

// UPDATE TASK
router.put(
  "/:id",
  authMiddleware,
  updateTask
);

// DELETE TASK
router.delete(
  "/:id",
  authMiddleware,
  deleteTask
);

export default router;